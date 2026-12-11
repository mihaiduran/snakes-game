import Link from "next/link";
import Leaderboard from "@/components/Leaderboard";

export default function LeaderboardPage() {
  return (
    <main className="flex min-h-[calc(100vh-48px)] flex-col items-center justify-center gap-10">
      <h1 className="text-5xl">LEADERBOARD</h1>

      <div className="flex items-start gap-10">
        <Leaderboard />
      </div>

      <Link
        href="/"
        className="group transition-transform duration-100 hover:scale-110 active:scale-95"
      >
        &gt; BACK &lt;
      </Link>
    </main>
  );
}
