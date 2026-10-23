import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-[85vh] flex-col items-center justify-center gap-8">
      <h1 className="text-5xl">SNAKES GAME</h1>

      <nav className="flex flex-col items-center gap-4">
        <Link
          href="/game"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className="invisible group-hover:visible">&gt; </span>
          START GAME
          <span className="invisible group-hover:visible"> &lt;</span>
        </Link>

        <Link
          href="/leaderboard"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className="invisible group-hover:visible">&gt; </span>
          LEADERBOARD
          <span className="invisible group-hover:visible"> &lt;</span>
        </Link>

        <Link
          href="/options"
          className="group transition-transform duration-100 hover:scale-110 active:scale-95"
        >
          <span className="invisible group-hover:visible">&gt; </span>
          OPTIONS
          <span className="invisible group-hover:visible"> &lt;</span>
        </Link>
      </nav>
    </main>
  );
}
