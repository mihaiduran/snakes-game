"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function GameOverPage() {
  const searchParams = useSearchParams();
  const score = Number(searchParams.get("score"));
  const highscore = Number(searchParams.get("highscore"));

  const [selectedButton, setSelectetButton] = useState(0);
  const router = useRouter();

  const newHighscore = searchParams.get("newHighscore") === "true";

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectetButton((prev) => (prev + 1) % 2);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectetButton((prev) => (prev + 1) % 2);
      }

      if (event.key === "Enter" && !event.repeat) {
        event.preventDefault();
        if (event.repeat) return;

        const pages = ["/game", "/"];
        router.push(pages[selectedButton]);
      }

      if (event.repeat) return;
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedButton, router]);

  return (
    <main className="flex min-h-[calc(100vh-48px)] flex-col items-center justify-center gap-8 text-center">
      <h1 className="text-6xl">GAME OVER</h1>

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
        <Link
          onMouseEnter={() => setSelectetButton(0)}
          href="/game"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className={selectedButton === 0 ? "visible" : "invisible"}>
            &gt;{" "}
          </span>
          PLAY AGAIN
          <span className={selectedButton === 0 ? "visible" : "invisible"}>
            {" "}
            &lt;
          </span>
        </Link>

        <Link
          onMouseEnter={() => setSelectetButton(1)}
          href="/"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className={selectedButton === 1 ? "visible" : "invisible"}>
            &gt;{" "}
          </span>
          MAIN MENU
          <span className={selectedButton === 1 ? "visible" : "invisible"}>
            {" "}
            &lt;
          </span>
        </Link>
      </div>
    </main>
  );
}
