"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [selectedButton, setSelectetButton] = useState(0);
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectetButton((prev) => (prev + 1) % 3);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectetButton((prev) => (prev + 2) % 3);
      }

      if (event.key === "Enter") {
        event.preventDefault();
        if (event.repeat) return;

        const pages = ["/game", "/leaderboard", "/options"];
        router.push(pages[selectedButton]);
      }

      if (event.repeat) return;
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedButton, router]);

  return (
    <main className="flex min-h-[85vh] flex-col items-center justify-center gap-8">
      <h1 className="text-7xl">SNAKES GAME</h1>

      <nav className="flex flex-col items-center gap-4">
        <Link
          onMouseEnter={() => setSelectetButton(0)}
          href="/game"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className={selectedButton === 0 ? "visible" : "invisible"}>
            &gt;{" "}
          </span>
          START GAME
          <span className={selectedButton === 0 ? "visible" : "invisible"}>
            {" "}
            &lt;
          </span>
        </Link>

        <Link
          onMouseEnter={() => setSelectetButton(1)}
          href="/leaderboard"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className={selectedButton === 1 ? "visible" : "invisible"}>
            &gt;{" "}
          </span>
          LEADERBOARD
          <span className={selectedButton === 1 ? "visible" : "invisible"}>
            {" "}
            &lt;
          </span>
        </Link>

        <Link
          onMouseEnter={() => setSelectetButton(2)}
          href="/options"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className={selectedButton === 2 ? "visible" : "invisible"}>
            &gt;{" "}
          </span>
          OPTIONS
          <span className={selectedButton === 2 ? "visible" : "invisible"}>
            {" "}
            &lt;
          </span>
        </Link>
      </nav>
    </main>
  );
}
