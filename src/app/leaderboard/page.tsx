import Link from "next/link";
import Leaderboard from "@/components/Leaderboard";

export default function LeaderboardPage() {
  return (
    <main className="text-center">
      <h1>Leaderboard</h1>

      <Leaderboard />

      <Link href="/">
        <button className="border">
          BACK
        </button>
      </Link>
    </main>
  );
}