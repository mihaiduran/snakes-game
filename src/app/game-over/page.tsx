"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function GameOverPage() {
    const searchParams = useSearchParams();
    const score = searchParams.get("score");
  
  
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

      <p>Score: {score}</p>
    </main>
  );
}