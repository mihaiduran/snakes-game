import { changeDirection, movementSnake } from "./snake.keyboard";
import { pauseGame } from "./system.keyboard";

export function handleKeyDown(event: KeyboardEvent, updateSnake: () => void) {
  const key = event.key;
  event.preventDefault();

  switch (key.toLowerCase()) {
    case "w":
    case "s":
    case "a":
    case "d":
    case "arrowup":
    case "arrowdown":
    case "arrowleft":
    case "arrowright":
      changeDirection(key.toLowerCase());
      //movementSnake(key.toLowerCase());
      break;

    case "escape":
      return "exit";

    case " ":
      pauseGame();
      break;

    default:
      break;
  }
}
