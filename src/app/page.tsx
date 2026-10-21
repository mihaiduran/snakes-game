import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-[85vh] flex-col items-center justify-center gap-8">
      <h1 className="text-5xl">SNAKES GAME</h1>

      <nav className="flex flex-col items-center gap-4">
        <Link href="/game" className="">
          START GAME
        </Link>

        <Link href="/leaderboard" className="">
          LEADERBOARD
        </Link>

        <Link href="/options" className="">
          OPTIONS
        </Link>
      </nav>
    </main>
  );
}
