"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Block from "@/components/Block";
import { getTheme, setTheme, Theme } from "@/services/themeService";

const THEME_LABELS: Record<Theme, string> = {
  default: "LIGHT",
  inverted: "DARK",
};

export default function OptionsPage() {
  const [selectedButton, setSelectetButton] = useState(0);
  const [theme, setThemeState] = useState<Theme>("default");
  const router = useRouter();

  useEffect(() => {
    setThemeState(getTheme());
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "default" ? "inverted" : "default";
    setTheme(next);
    setThemeState(next);
  }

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

      if (
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        selectedButton === 0
      ) {
        event.preventDefault();
        toggleTheme();
      }

      if (event.key === "Enter") {
        event.preventDefault();
        if (event.repeat) return;

        if (selectedButton === 0) {
          toggleTheme();
        } else {
          router.push("/");
        }
      }

      if (event.key === "Escape") {
        router.push("/");
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <main className="flex min-h-[calc(100vh-48px)] flex-col items-center justify-center gap-10">
      <h1 className="text-5xl">OPTIONS</h1>

      <section className="flex flex-col items-start gap-10 p-6">
        <div className="flex items-center gap-19">
          <h2 className="text-xl">THEME</h2>

          <button
            onMouseEnter={() => setSelectetButton(0)}
            onClick={toggleTheme}
            className="cursor-pointer transition-transform duration-100 hover:scale-110 active:scale-95"
          >
            <span className={selectedButton === 0 ? "visible" : "invisible"}>
              &lt;{" "}
            </span>
            {THEME_LABELS[theme]}
            <span className={selectedButton === 0 ? "visible" : "invisible"}>
              {" "}
              &gt;
            </span>
          </button>
        </div>

        {/* <div className="flex border-2 border-foreground items-center">
          <Block type="empty" />
          <Block type="snake" />
          <Block type="snake" />
          <Block type="snake" />
          <Block type="snake" />
          <Block type="empty" />
          <Block type="empty" />
          <Block type="apple" />
          <Block type="empty" />
        </div> */}
      </section>

      <Link
        onMouseEnter={() => setSelectetButton(1)}
        href="/"
        className="group transition-transform duration-100 hover:scale-110 active:scale-95"
      >
        <span className={selectedButton === 1 ? "visible" : "invisible"}>
          &gt;{" "}
        </span>
        BACK
        <span className={selectedButton === 1 ? "visible" : "invisible"}>
          {" "}
          &lt;
        </span>
      </Link>
    </main>
  );
}
