import { Position } from "../types/Position";
import { initSnake } from "./Snake";

export let apples: Position[] = [{ x: 15, y: 15 }];

export function createApplePosition() {
  apples[0] = {
    x: Math.floor(Math.random() * 30),
    y: Math.floor(Math.random() * 30),
  };
}

export function checkApple() {
  if (initSnake[0].x === apples[0].x && initSnake[0].y === apples[0].y) {
    createApplePosition();
  }
}
