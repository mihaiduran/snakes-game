import { Position } from "../types/Position";
import { eatenApples } from "./Apple";

export const initSnake: Position[] = [
  { x: 5, y: 8 },
  { x: 4, y: 8 },
  { x: 3, y: 8 },
  { x: 2, y: 8 },
  { x: 1, y: 8 },
  { x: 0, y: 8 },
  { x: 6, y: 8 },
  { x: 7, y: 8 },
];

let growUntil: number = 0;

function growSnake(tail: Position) {
  initSnake.push({
    x: tail.x,
    y: tail.y,
  });
}

function growing(): boolean {
  return initSnake.length < growUntil;
}

export function checkLast() {
  if (growing()) {
    growSnake(initSnake[initSnake.length - 1]);
  }
  for (let i = 0; i < eatenApples.length; i++) {
    if (
      initSnake[initSnake.length - 1].x === eatenApples[i].x &&
      initSnake[initSnake.length - 1].y === eatenApples[i].y
    ) {
      growUntil = initSnake.length + 10;

      eatenApples.splice(i, 1);
    }
  }
}
