"use client";

import Grid from "./Grid";
import { initSnake, checkLast } from "@/game/Snake";
import { apples, checkApple } from "@/game/Apple";
import { handleKeyDown } from "@/game/Keyboard";
import { useEffect, useState } from "react";
import { lastDirection, movementSnake } from "@/game/snake.keyboard";
import { checkCollision } from "@/game/Snake";

export default function Game() {
  const apple = apples[0];
  const [snakeState, setSnake] = useState(initSnake);
  
  function updateSnake() {
  setSnake([...initSnake]);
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
      
      checkApple();
      checkLast();
      updateSnake();
      if (checkCollision()) {
        alert("Game Over :(");
        window.location.reload();
      }

    }, 100);

    return () => clearInterval(timer);
  }, []);





  return (
    <>  
      <header className="text-center">
        <h1><b>SnakesGame</b></h1>
      </header>
      
      <main className="flex min-h-screen items-center justify-center bg-white">
        <Grid snake={snakeState} apple={apple} />
      </main>
    </>

  );
}