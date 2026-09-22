import { initSnake } from "./Snake";
import { getGridSize } from "@/components/Grid";

export let lastDirection = "d";

export function changeDirection(direction: string) {
  lastDirection = direction;
}

export function movementSnake(direction: string) {
  const newSnake = [...initSnake];

  for (let i = initSnake.length - 1; i > 0; i--) {
    initSnake[i].x = initSnake[i - 1].x;
    initSnake[i].y = initSnake[i - 1].y;
  }

  switch (direction) {
    case "arrowup":
    case "w":
      if (initSnake[0].y <= 0) {
        initSnake[0].y = getGridSize() - 1;
      } else {
        initSnake[0].y -= 1;
      }
      break;
    case "arrowdown":
    case "s":
      if (initSnake[0].y >= getGridSize() - 1) {
        initSnake[0].y = 0;
      } else {
        initSnake[0].y += 1;
      }
      break;
    case "ArrowLeft":
    case "a":
      if (initSnake[0].x <= 0) {
        initSnake[0].x = getGridSize() - 1;
      } else {
        initSnake[0].x -= 1;
      }
      break;
    case "ArrowRight":
    case "d":
      if (initSnake[0].x >= getGridSize() - 1) {
        initSnake[0].x = 0;
      } else {
        initSnake[0].x += 1;
      }
      break;
    default:
      break;
  }
}
