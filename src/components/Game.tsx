"use client";

import Grid from "./Grid";
import { initSnake, checkLast, checkCollision, resetSnake } from "@/game/Snake";
import { apples, checkApple, createApplePosition } from "@/game/Apple";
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
  const [pauseSelection, setPauseSelection] = useState(0);
  const pauseSelectionRef = useRef(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const countdownRef = useRef<number | null>(null);
  const countdownTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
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

  function selectPauseOption(index: number) {
    pauseSelectionRef.current = index;
    setPauseSelection(index);
  }

  function clearCountdown() {
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    countdownTimerRef.current = null;
    countdownRef.current = null;
    setCountdown(null);
  }

  function startCountdown() {
    clearCountdown();
    countdownRef.current = 3;
    setCountdown(3);
    countdownTimerRef.current = setInterval(() => {
      const next = (countdownRef.current ?? 1) - 1;
      if (next <= 0) {
        clearCountdown();
      } else {
        countdownRef.current = next;
        setCountdown(next);
      }
    }, 600);
  }

  function pause() {
    clearCountdown();
    selectPauseOption(0);
    pausedRef.current = true;
    setPaused(true);
  }

  function unpause() {
    pausedRef.current = false;
    setPaused(false);
  }

  function resume() {
    unpause();
    startCountdown();
  }

  function restart() {
    resetSnake();
    resetDirection();
    createApplePosition(0);
    scoreRef.current = 0;
    setScore(0);
    updateSnake();
    unpause();
  }

  const PAUSE_OPTIONS = [
    { label: "RESUME", action: resume },
    { label: "RESTART", action: restart },
    {
      label: "MENU",
      action: () => {
        window.location.href = "/";
      },
    },
  ];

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
        event.preventDefault();
        if (pausedRef.current) resume();
        else pause();
        return;
      }

      if (pausedRef.current) {
        const key = event.key.toLowerCase();
        const count = PAUSE_OPTIONS.length;

        if (key === "arrowdown" || key === "s") {
          event.preventDefault();
          selectPauseOption((pauseSelectionRef.current + 1) % count);
        } else if (key === "arrowup" || key === "w") {
          event.preventDefault();
          selectPauseOption((pauseSelectionRef.current - 1 + count) % count);
        } else if (key === "enter") {
          event.preventDefault();
          if (event.repeat) return;
          PAUSE_OPTIONS[pauseSelectionRef.current].action();
        }
        return;
      }

      if (countdownRef.current !== null) return;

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
      if (pausedRef.current || countdownRef.current !== null) return;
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
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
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

  const isNewPB = !!username && score > highscore;
  const justBrokePB = isNewPB && score === highscore + 1;

  let scoreAnimation = "";
  if (justBrokePB) scoreAnimation = "animate-pb-burst";
  else if (score > 0) scoreAnimation = "animate-score-punch";

  const rankAnimation = score > 0 ? "inline-block animate-score-punch" : "";

  const PB_BAR_BLOCKS = 20;
  const showPBBar = !!username && highscore > 0;
  const pbPercent = showPBBar ? Math.floor((score / highscore) * 100) : 0;
  const pbBlocks = Math.min(
    PB_BAR_BLOCKS,
    Math.floor((pbPercent / 100) * PB_BAR_BLOCKS),
  );

  return (
    <>
      <main className="flex min-h-[calc(100vh-48px)] items-start justify-center gap-6 px-6 pt-30">
        <div className="flex items-stretch gap-6">
          <aside className="relative flex w-40 shrink-0 flex-col gap-6 text-right">
            <section>
              <h2 className="relative mb-3 text-[20px] text-foreground">
                {isNewPB && (
                  <span className="animate-pb-label absolute bottom-full right-0 mb-1 whitespace-nowrap text-[12px] text-white">
                    NEW PB!
                  </span>
                )}
                SCORE
              </h2>
              <p
                className={`text-5xl tabular-nums ${
                  isNewPB ? "text-gold" : ""
                }`}
              >
                <span key={score} className={`inline-block ${scoreAnimation}`}>
                  {String(score).padStart(3, "0")}
                </span>
              </p>
            </section>

            {/* < div className="h-px w-full bg-black" /> */}

            <section>
              <h2 className="mb-3 text-[10px] text-foreground">
                PERSONAL BEST
              </h2>
              <p className="text-3xl tabular-nums">
                {String(highscore).padStart(3, "0")}
              </p>
            </section>

            {showPBBar && (
              <section className="absolute right-0 bottom-0 flex flex-col items-end">
                <div className="flex flex-col-reverse gap-[6px]">
                  {Array.from({ length: PB_BAR_BLOCKS }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-[14px] w-[14px] ${
                        index < pbBlocks
                          ? isNewPB
                            ? "bg-gold"
                            : "bg-foreground"
                          : "bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              </section>
            )}
          </aside>

          <section className="relative shrink-0">
            <div
              className={
                paused || countdown !== null ? "opacity-30 grayscale" : ""
              }
            >
              <Grid snake={snakeState} apple={apple} />
            </div>

            {paused && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center gap-8"
              >
                <div className="h-32 w-10 bg-foreground" />
                <div className="h-32 w-10 bg-foreground" />
              </div>
            )}

            {countdown !== null && (
              <div
                aria-live="assertive"
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-6xl"
              >
                <span key={countdown} className="animate-score-punch">
                  {countdown}
                </span>
              </div>
            )}
          </section>
        </div>

        {paused ? (
          <aside
            role="dialog"
            aria-label="Pause menu"
            className="flex w-90 shrink-0 flex-col items-center gap-8 text-center"
          >
            <h2 className="mb-8 text-5xl">PAUSED</h2>
            {PAUSE_OPTIONS.map((option, index) => (
              <button
                key={option.label}
                type="button"
                onMouseEnter={() => selectPauseOption(index)}
                onClick={option.action}
                className="cursor-pointer text-[18px] transition-transform duration-100 hover:scale-110 active:scale-95"
              >
                <span
                  className={pauseSelection === index ? "visible" : "invisible"}
                >
                  &gt;{" "}
                </span>
                {option.label}
                <span
                  className={pauseSelection === index ? "visible" : "invisible"}
                >
                  {" "}
                  &lt;
                </span>
              </button>
            ))}
          </aside>
        ) : (
          <aside className="w-90 shrink-0">
            <h2 className="mb-6 text-[25px]">TOP 5 PLAYERS</h2>
            <div className="space-y-4 border-2 border-foreground p-4 mb-6">
              {liveLeaderboard.slice(0, 5).map((player, index) => {
                const isCurrent = player.username === "__CURRENT__";
                const isPersonalBest = player.username === getUsername();

                return (
                  <div
                    key={player.username}
                    className={`relative flex items-center justify-between gap-3 p-2 text-[15px] ${
                      isCurrent ? "border-2 border-foreground" : ""
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {isCurrent ? (
                        <>
                          <span key={currentRank} className={rankAnimation}>
                            #{index + 1}
                          </span>{" "}
                          CURRENT
                        </>
                      ) : (
                        <>
                          #{index + 1} {player.username}
                        </>
                      )}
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

            {currentRank > 5 && (
              <div className="border-2 border-foreground p-4 mb-10">
                <div className="relative flex items-center justify-between gap-3 p-2 text-[15px]">
                  <span>
                    <span key={currentRank} className={rankAnimation}>
                      #{currentRank}
                    </span>{" "}
                    CURRENT
                  </span>
                  <p>{score}</p>
                </div>
              </div>
            )}
          </aside>
        )}
      </main>
    </>
  );
}
