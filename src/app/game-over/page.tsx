"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function GameOverPage() {
    const searchParams = useSearchParams();
    const score = Number(searchParams.get("score"));
    const highscore = Number(searchParams.get("highscore")); 
  
    const newHighscore = searchParams.get("newHighscore") === "true";
  
    return (
    <main className="text-center">
      <h1>GAME OVER</h1>


      {newHighscore ? (
        <>
          <p>New Highscore</p>
          <p>Score: {score}</p>
        </>
      ) : (
        <>
          <p>Score: {score}</p>
          <p>Your Highscore: {highscore}</p>
        </>
        
      )}



      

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