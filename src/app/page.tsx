"use client";

import Link from "next/link";
import { getUsername, logout } from "@/services/authService";
import {useEffect, useState} from "react";

export default function Home() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    setUsername(getUsername());

    
  }, []);
//logout hinzufügen
function handleLogout() {
      logout();
      setUsername(null);
    }

  return(
    <main className="text-center">
      <h1>Snakes Game</h1>

      {username ? (
  <div>
    <p>👤 {username}</p>
    <button className="border" onClick={handleLogout}>
      logout
    </button>
  </div>
) : (
  <Link href="/login">
    <button className="border">
      login
    </button>
  </Link>
)}
      


      <div className="flex flex-col items-center gap-2">
        <Link href="/game">
          <button className="border">
            [START GAME]
          </button>
        </Link>

        <Link href="/leaderboard">
          <button className="border">
            [LEADERBOEARD]
          </button>
        </Link>

        <Link href="/options">
          <button className="border">
            [OPTIONS]
          </button>
        </Link>

        
      </div>
      


    </main>
  );
}