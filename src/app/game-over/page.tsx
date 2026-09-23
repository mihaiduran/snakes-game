"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function GameOverPage() {
    const searchParams = useSearchParams();
    const score = searchParams.get("score");
  
  
    return (
    <main className="text-center">
      <h1>GAME OVER</h1>

      <p>Score: {score}</p>

      <div className="flex flex-col items-center gap-2">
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
      </div>
      
    </main>
  );
}