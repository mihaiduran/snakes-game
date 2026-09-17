import { movementSnake } from "./snake.keyboard";
import { pauseGame } from "./system.keyboard";

export function handleKeyDown(event: KeyboardEvent, updateSnake: () => void) {
  const key = event.key;

  switch (key.toLowerCase()) {
    case "w":
    case "s":
    case "a":
    case "d":
    case "arrowup":
    case "arrowdown":
    case "arrowleft":
    case "arrowright":
      movementSnake(key.toLowerCase());
      updateSnake();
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
