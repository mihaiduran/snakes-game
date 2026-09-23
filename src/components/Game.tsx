"use client";

import Grid from "./Grid";
import { initSnake, checkLast, checkCollision } from "@/game/Snake";
import { apples, checkApple } from "@/game/Apple";
import { handleKeyDown } from "@/game/Keyboard";
import { useEffect, useState, useRef } from "react";
import { lastDirection, movementSnake } from "@/game/snake.keyboard";








export default function Game() {
  const apple = apples[0];
  const [snakeState, setSnake] = useState(initSnake);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  
  function updateSnake() {
  setSnake([...initSnake]);
}
 function increaseScore() {
  scoreRef.current += 1;
  setScore(score => score + 1);
}



  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      handleKeyDown(event, updateSnake);
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);


  //Game Tick
  useEffect(() => {
    const timer = setInterval(() => {
      movementSnake(lastDirection); //call movementSnake every 200ms
      
      if (checkApple()) {
        increaseScore();
      }

      checkLast();
      updateSnake();
      if (checkCollision()) {
        window.location.href = `/game-over?score=${scoreRef.current}`;
      }

    }, 100);

    return () => clearInterval(timer);
  }, []);





  return (
    <>  
      <header className="text-center">
        <h1><b>SnakesGame</b></h1>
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