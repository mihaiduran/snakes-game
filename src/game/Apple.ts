import { Position } from "../types/Position";

export function createApplePosition(): Position {
  return {
    x: Math.floor(Math.random() * 30),
    y: Math.floor(Math.random() * 30),
  };
}
