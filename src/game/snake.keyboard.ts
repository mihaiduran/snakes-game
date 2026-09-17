import { snake } from "./Snake";
import { Position } from "@/types/Position";

export function movementSnake(direction: string) {
  const newSnake = [...snake];

  switch (direction) {
    case "w":
      snake[0].y -= 1;
      break;
    case "s":
      snake[0].y += 1;
      break;
    case "a":
      snake[0].x -= 1;
      break;
    case "d":
      snake[0].x += 1;
      break;
    default:
      break;
  }
}
