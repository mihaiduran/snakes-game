"use client";

import { useEffect, useState } from "react";
import { getLeaderboard } from "@/services/gameDataService";
import { GameData } from "@/types/GameData";

export default function Leaderboard() {
  const [gameData, setGameData] = useState<GameData[]>([]);

  useEffect(() => {
    async function loadLeaderboard() {
      const data = await getLeaderboard();
      setGameData(data);
    }
    loadLeaderboard();
  }, []);

  return (
    <div className="border">
      {gameData.map((player: any) => (
        <div key={player.id}>
          <p>
            {player.username}: {player.score}
          </p>
        </div>
      ))}
    </div>
  );
}
