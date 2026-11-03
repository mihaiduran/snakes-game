"use client";

import Grid from "./Grid";
import { initSnake, checkLast, checkCollision, resetSnake } from "@/game/Snake";
import { apples, checkApple } from "@/game/Apple";
import { handleKeyDown } from "@/game/Keyboard";
import { useEffect, useState, useRef } from "react";
import {
  lastDirection,
  movementSnake,
  resetDirection,
} from "@/game/snake.keyboard";
import { updateGameData } from "@/services/gameDataService";
import { getUsername } from "@/services/authService";
import { getLeaderboard } from "@/services/gameDataService";
import { GameData } from "@/types/GameData";

export default function Game() {
  const apple = apples[0];
  const [snakeState, setSnake] = useState(initSnake);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [highscore, setHighscore] = useState(0);
  const [leaderboard, setLeaderboard] = useState<
    { username: string; score: number }[]
  >([]);

  function updateSnake() {
    console.log("Rendered snake length:", initSnake.length);
    setSnake([...initSnake]);
  }
  function increaseScore() {
    scoreRef.current += 1;
    setScore((score) => score + 1);
  }

  useEffect(() => {
    async function loadLeaderboard() {
      const data = await getLeaderboard();

      setLeaderboard(
        data.sort((a: GameData, b: GameData) => b.score - a.score),
      );
    }

    loadLeaderboard();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        pausedRef.current = !pausedRef.current;
        setPaused(pausedRef.current);
        return;
      }
      handleKeyDown(event, updateSnake);
    }

    resetSnake();
    resetDirection();
    scoreRef.current = 0;
    setScore(0);
    pausedRef.current = false;
    setPaused(false);
    updateSnake();
    const timer = setInterval(async () => {
      if (pausedRef.current) return;
      movementSnake(lastDirection); //call movementSnake every tick

      if (checkApple()) {
        increaseScore();
      }

      checkLast();
      updateSnake();
      if (checkCollision()) {
        const username = getUsername();

        const result = username
          ? await updateGameData(username, scoreRef.current)
          : undefined;

        window.location.href = `/game-over?score=${scoreRef.current}&highscore=${result?.gameData?.score ?? scoreRef.current}&newHighscore=${result?.newHighscore ?? false}`;
      }
    }, 100);

    async function loadHighscore() {
      const username = getUsername();

      if (!username) return;

      const leaderboard = await getLeaderboard();

      const player = leaderboard.find(
        (entry: { username: string; score: number }) =>
          entry.username === username,
      );
      setHighscore(player?.score ?? 0);
    }

    loadHighscore();

    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const username = getUsername();

  const liveLeaderboard = [
    ...leaderboard,
    { username: "__CURRENT__", score },
  ].sort((a, b) => b.score - a.score);

  const currentRank =
    liveLeaderboard.findIndex((player) => player.username === "__CURRENT__") +
    1;
  return (
    <>
      <main className="flex min-h-[calc(100vh-48px)] items-start justify-center gap-6 px-6 pt-30">
        <aside className="w-40 shrink-0 space-y-6 text-right">
          <section>
            <h2 className="mb-3 text-[20px] text-foreground">SCORE</h2>
            <p className="text-5xl tabular-nums">
              {String(score).padStart(3, "0")}
            </p>
          </section>

          {/* < div className="h-px w-full bg-black" /> */}

          <section>
            <h2 className="mb-3 text-[10px] text-foreground">PERSONAL BEST</h2>
            <p className="text-3xl tabular-nums">
              {String(highscore).padStart(3, "0")}
            </p>
          </section>
        </aside>

        <section className="shrink-0">
          <Grid snake={snakeState} apple={apple} />
        </section>

        <aside className="w-90 shrink-0">
          <h2 className="mb-6 text-[25px]">TOP 5 PLAYERS</h2>
          <div className="space-y-4 border-2 border-foreground p-4 mb-6">
            {liveLeaderboard.slice(0, 5).map((player, index) => {
              const isYou = player.username === "CURRENT";
              const isPersonalBest = player.username === getUsername();

              return (
                <div
                  key={player.username}
                  className={`relative flex items-center justify-between gap-3 p-2 text-[15px] ${
                    isYou ? "border-2 border-foreground" : ""
                  }`}
                >
                  <span className="flex items-center gap-2">
                    #{index + 1} {player.username}
                    {index === 0 && (
                      <svg
                        className="w-6 h-6"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M21 21H3v-2h18v2ZM5 5h2v2H5v8h14V7h-2V5h2V3h2v14H3V3h2v2Zm4 4H7V7h2v2Zm8 0h-2V7h2v2Zm-6-2H9V5h2v2Zm4 0h-2V5h2v2Zm-2-2h-2V3h2v2Z" />
                      </svg>
                    )}
                  </span>
                  <p>{player.score}</p>

                  {isPersonalBest && (
                    <span className="absolute -right-20 top-1/2]">YOU</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="border-2 border-foreground p-4 mb-10">
            <div className="relative flex items-center justify-between gap-3 p-2 text-[15px]">
              <span>#{currentRank} CURRENT</span>
              <p>{score}</p>
            </div>
          </div>
        </aside>
      </main>
    </>
  );
}
