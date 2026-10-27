"use client";

import { useEffect, useState } from "react";
import { getLeaderboard } from "@/services/gameDataService";
import { GameData } from "@/types/GameData";
import { getUsername } from "@/services/authService";
import { getDynamicDataPostponedState } from "next/dist/server/app-render/postponed-state";

export default function Leaderboard() {
  const [gameData, setGameData] = useState<GameData[]>([]);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    setUsername(getUsername());

    async function loadLeaderboard() {
      const data = await getLeaderboard();
      setGameData(data);
    }
    loadLeaderboard();
  }, []);

  const yourRank = username
    ? gameData.findIndex((player) => player.username === username) + 1
    : 0;

  const yourScore =
    gameData.find((player) => player.username === username)?.score ?? 0;

  const topScore = gameData[0]?.score ?? 0;

  const pointsToFirst = Math.max(0, topScore - yourScore + 1);

  return (
    <div className="flex items-start gap-10">
      <aside className="w-50 shrink-0 text-right">
        <h2 className="mb-3 text-xl">YOUR RANK</h2>
        <p className="text-5xl">
          {yourRank > 0 ? `#${String(yourRank)}` : "-"}
        </p>
      </aside>

      <div className="w-[450px] h-[500px] overflow-y-auto border-2 border-black p-2">
        {gameData.map((player, index) => (
          <div
            className={`flex items-center justify-between items-start p-3 ${
              player.username === username ? "border-2 border-black" : ""
            }`}
            key={player.id}
          >
            <span className="w-20 shrink-0">#{index + 1}</span>
            <span className="flex-1 text-left">
              {player.username === username ? "YOU" : player.username}
            </span>
            <span>{player.score}</span>
          </div>
        ))}
      </div>

      <aside className="w-72 shrink-0">
        <h2 className="text-lg">🏆 {pointsToFirst} PTS TO #1</h2>
      </aside>
    </div>
  );
}
