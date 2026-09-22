import { Position } from "../types/Position";
import { initSnake } from "./Snake";

export let apples: Position[] = [{ x: 15, y: 15 }];
export let eatenApples: Position[] = [];

export function createApplePosition(index: number) {
  apples[index] = {
    x: Math.floor(Math.random() * 30),
    y: Math.floor(Math.random() * 30),
  };
}

export function checkApple() {
  for (let i = 0; i < apples.length; i++) {
    if (initSnake[0].x === apples[i].x && initSnake[0].y === apples[i].y) {
      eatenApples.push({ ...apples[i] });

      createApplePosition(i);
    }
  }
}
