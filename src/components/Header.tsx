"use client";

import { useEffect, useState, useRef } from "react";
import { getUsername, logout } from "@/services/authService";
import Link from "next/link";

export default function Header() {
  const [username, setUsername] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setUsername(getUsername());

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    const interval = setInterval(() => {
      const currentUsername = getUsername();

      setUsername(currentUsername);

      if (!currentUsername) {
        setMenuOpen(false);
      }
    }, 1000);

    return () => {
      clearInterval(interval);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleLogout() {
    logout();
    setUsername(null);
    setMenuOpen(false);
    window.location.reload();
  }

  return (
    <header className="flex items-center justify-between border-b border-foreground/20 px-8 py-2">
      <Link href="/" className="text-xs hover:opacity-70 transtion-opacity">
        SNAKES GAME
      </Link>

      {username ? (
        <div
          ref={menuRef}
          className="relative hover:opacity-80 transtion-opacity"
        >
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex cursor-pointer items-center gap-2"
          >
            {
              <svg
                className="w-4 h-4"
                xmlns=" http://www.w3.org/2000/svg"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1"
                viewBox="0 0 24 24"
              >
                <path d="M6 22H4v-4h2v4Zm14 0h-2v-4h2v4ZM8 18H6v-2h2v2Zm10 0h-2v-2h2v2Zm-2-2H8v-2h8v2Zm-1-4H9v-2h6v2Zm-6-2H7V4h2v6Zm8 0h-2V4h2v6Zm-2-6H9V2h6v2Z" />
              </svg>
            }
            <span className="text-xs">{username}</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-20 mt-3 border border-foreground/20 bg-background p-2 shadow-sm">
              <button
                onClick={handleLogout}
                className="cursor-pointer px-4 py-2 text-xs hover:bg-foreground/5"
              >
                LOGOUT
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link href="/login" className="text-xs hover:underline">
          LOGIN
        </Link>
      )}
    </header>
  );
}
