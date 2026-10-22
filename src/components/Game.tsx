"use client";

import Grid from "./Grid";
import { initSnake, checkLast, checkCollision, resetSnake } from "@/game/Snake";
import { apples, checkApple } from "@/game/Apple";
import { handleKeyDown } from "@/game/Keyboard";
import { useEffect, useState, useRef } from "react";
import { lastDirection, movementSnake } from "@/game/snake.keyboard";
import { updateGameData } from "@/services/gameDataService";
import { getUsername } from "@/services/authService";
import { getLeaderboard } from "@/services/gameDataService";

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
        data
          .sort(
            (a: { score: number }, b: { score: number }) => b.score - a.score,
          )
          .slice(0, 5),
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

  //Game Tick
  useEffect(() => {}, []);

  return (
    <>
      <main className="flex min-h-[calc(100vh-48px)] items-start justify-center gap-6 px-6 pt-30">
        <aside className="w-40 shrink-0 space-y-6 text-right">
          <section>
            <h2 className="mb-3 text-[20px] text-black">SCORE</h2>
            <p className="text-5xl tabular-nums">
              {String(score).padStart(3, "0")}
            </p>
          </section>

          {/* < div className="h-px w-full bg-black" /> */}

          <section>
            <h2 className="mb-3 text-[10px] text-black">PERSONAL BEST</h2>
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

          <div className="space-y-4 border-2 border-black p-4">
            {leaderboard.map((player, index) => {
              const isYou = player.username === getUsername();

              return (
                <div
                  key={player.username}
                  className={`flex justify-between items-center gap-3 p-2 text-[15px] ${
                    isYou ? "border-2 border-black" : ""
                  }`}
                >
                  <span>
                    #{index + 1} {player.username}
                  </span>
                  <span>{player.score}</span>
                </div>
              );
            })}
          </div>
        </aside>
      </main>
    </>
  );
}
