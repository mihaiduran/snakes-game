import { initSnake } from "./Snake";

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
    case "w":
      initSnake[0].y -= 1;
      break;
    case "s":
      initSnake[0].y += 1;
      break;
    case "a":
      initSnake[0].x -= 1;
      break;
    case "d":
      initSnake[0].x += 1;
      break;
    default:
      break;
  }
}
