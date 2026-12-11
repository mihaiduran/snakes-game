import { initSnake } from "./Snake";
import { getGridSize } from "@/components/Grid";

export let lastDirection = "d";
let currentDirection = "d";

export function resetDirection() {
  lastDirection = "d";
  currentDirection = "d";
}

export function changeDirection(direction: string) {
  if (
    (currentDirection === "arrowup" && direction === "arrowdown") ||
    (currentDirection === "arrowdown" && direction === "arrowup") ||
    (currentDirection === "arrowleft" && direction === "arrowright") ||
    (currentDirection === "arrowright" && direction === "arrowleft") ||
    (currentDirection === "w" && direction === "s") ||
    (currentDirection === "s" && direction === "w") ||
    (currentDirection === "a" && direction === "d") ||
    (currentDirection === "d" && direction === "a")
  ) {
    return;
  }

  lastDirection = direction;
}

export function movementSnake(direction: string) {
  currentDirection = direction;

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
    case "arrowleft":
    case "a":
      if (initSnake[0].x <= 0) {
        initSnake[0].x = getGridSize() - 1;
      } else {
        initSnake[0].x -= 1;
      }
      break;
    case "arrowright":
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
