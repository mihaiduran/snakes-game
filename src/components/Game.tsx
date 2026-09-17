"use client";

import Grid from "./Grid";
import { snake } from "@/game/Snake";
import { createApplePosition } from "@/game/Apple";
import { handleKeyDown } from "@/game/Keyboard";
import { useEffect, useState } from "react";


export default function Game() {
  const apple = createApplePosition();
  const [snakeState, setSnake] = useState(snake);
  
  function updateSnake() {
  setSnake([...snake]);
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





  return (
    <>  
      <header>
        <h1><b>SnakesGame</b></h1>
      </header>
      
      <main className="flex min-h-screen items-center justify-center">
        <Grid snake={snakeState} apple={apple} />
      </main>
    </>

  );
}