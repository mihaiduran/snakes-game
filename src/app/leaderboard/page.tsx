import Link from "next/link";

export default function LeaderboardPage() {
  return (
    <main>
      <h1>Leaderboard</h1>

      <Link href="/">
        <button className="border">
          BACK
        </button>
      </Link>
    </main>
  );
}