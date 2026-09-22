import Link from "next/link";

export default function GameOverPage() {
  return (
    <main>
      <h1>GAME OVER</h1>

      <Link href="/game">
        <button className="border">
          PLAY AGAIN
        </button>
      </Link>

      <Link href="/">
        <button className="border">
          MAIN MENU
        </button>
      </Link>
    </main>
  );
}