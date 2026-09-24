"use client";

import Grid from "./Grid";
import { initSnake, checkLast, checkCollision, resetSnake } from "@/game/Snake";
import { apples, checkApple } from "@/game/Apple";
import { handleKeyDown } from "@/game/Keyboard";
import { useEffect, useState, useRef } from "react";
import { lastDirection, movementSnake } from "@/game/snake.keyboard";
import { updateGameData } from "@/services/gameDataService";
import { getUsername } from "@/services/authService";
import { PagesDevOverlayBridge } from "next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup";








export default function Game() {
  const apple = apples[0];
  const [snakeState, setSnake] = useState(initSnake);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  
  function updateSnake() {
  setSnake([...initSnake]);
}
 function increaseScore() {
  scoreRef.current += 1;
  setScore(score => score + 1);
}



  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        pausedRef.current = !pausedRef.current;
        setPaused(pausedRef.current);
        return;
      }
      handleKeyDown(event, updateSnake);
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);


  //Game Tick
  useEffect(() => {
    resetSnake();
    updateSnake();
    const timer = setInterval(async() => {
      if(pausedRef.current) return;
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

      window.location.href =
        `/game-over?score=${scoreRef.current}&highscore=${result?.gameData?.score ?? scoreRef.current}&newHighscore=${result?.newHighscore ?? false}`;
      }

    }, 100);

    return () => clearInterval(timer);
  }, []);




  return (
    <>  
      <header className="text-center">
        <h1>Snakes Game</h1>
      </header>
      
      <main>
        <p>Score: {score}</p>
        <section className="flex min-h-screen items-center justify-center bg-white">
          <Grid snake={snakeState} apple={apple} />
        </section>
        
      </main>
    </>

  );
}