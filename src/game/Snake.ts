import { Position } from "../types/Position";
import { eatenApples } from "./Apple";

export const initSnake: Position[] = [
  { x: 0, y: 8 },
  { x: -1, y: 8 },
  { x: -2, y: 8 },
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
      growUntil = initSnake.length + 2;

      eatenApples.splice(i, 1);
    }
  }
}

export function checkCollision(): boolean {
  const head = initSnake[0];

  for (let i = 1; i < initSnake.length; i++) {
    if (head.x === initSnake[i].x && head.y === initSnake[i].y) {
      return true;
    }
  }
  return false;
}

export function resetSnake() {
  initSnake.length = 0;
  initSnake.push({ x: 0, y: 8 }, { x: -1, y: 8 }, { x: -2, y: 8 });

  growUntil = 0;
  eatenApples.length = 0;
}
