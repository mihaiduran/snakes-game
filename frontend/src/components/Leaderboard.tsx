"use client";

import { useEffect, useState } from "react";
import { getLeaderboard } from "@/services/gameDataService";
import { GameData } from "@/types/GameData";
import { getUsername } from "@/services/authService";
import { useRouter } from "next/navigation";

export default function Leaderboard() {
  const [gameData, setGameData] = useState<GameData[]>([]);
  const [username, setUsername] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    setUsername(getUsername());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        router.push("/");
      }
    }
    window.addEventListener("keydown", handleKeyDown);

    async function loadLeaderboard() {
      const data = await getLeaderboard();

      setGameData(data);
    }
    loadLeaderboard();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  const yourRank = username
    ? gameData.findIndex((player) => player.username === username) + 1
    : gameData.length + 1;

  const yourScore =
    gameData.find((player) => player.username === username)?.score ?? 0;

  const nextScore = yourRank > 1 ? gameData[yourRank - 2].score : 0;

  const topScore = gameData[0]?.score ?? 0;

  const greenBlocksFirst =
    topScore > 0 ? Math.max(Math.floor((yourScore / topScore) * 20)) : 1;

  const greenBlocksNext =
    topScore > 0 ? Math.max(Math.floor((yourScore / nextScore) * 20)) : 1;

  const pointsToFirst = Math.max(0, topScore - yourScore + 1);

  const pointsToSecond = yourScore - (gameData[1]?.score ?? 0);

  const pointsToNext = Math.max(0, nextScore - yourScore + 1);

  return (
    <div className="flex items-start gap-10">
      <aside className="w-50 shrink-0 text-right">
        <h2 className="mb-3 text-xl">YOUR RANK</h2>
        <p className="text-5xl">
          {username && yourRank > 0 ? `#${String(yourRank)}` : "-"}
        </p>
      </aside>

      <div className="w-[450px] h-[500px] overflow-y-auto border-2 border-foreground p-2">
        {gameData.map((player, index) => (
          <div
            className={`flex items-center justify-between items-start p-3 ${
              player.username === username ? "border-2 border-foreground" : ""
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

      <aside className="w-100 shrink-0">
        <h2 className="text-lg">
          {yourRank === 1
            ? `#1 BY ${pointsToSecond} PTS`
            : `${pointsToFirst} PTS TO #1`}
        </h2>

        <div className="mt-3 flex gap-[6px]">
          {Array.from({ length: 20 }).map((_, index) => (
            <div
              key={index}
              className={`h-[14px] w-[14px] ${
                index < greenBlocksFirst ? "bg-[#91CE77]" : "bg-gray-400"
              }`}
            />
          ))}
        </div>

        {yourRank > 2 && (
          <div>
            <h2 className="text-lg mt-4">
              {yourRank === 1 ? `` : `${pointsToNext} PTS TO #${yourRank - 1}`}
            </h2>

            {yourRank > 2 && (
              <div className="mt-3 flex gap-[6px]">
                {Array.from({ length: 20 }).map((_, index) => (
                  <div
                    key={index}
                    className={`h-[14px] w-[14px] ${
                      index < greenBlocksNext ? "bg-[#91CE77]" : "bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
