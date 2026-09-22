import Link from "next/link";

export default function Home() {
  return(
    <main>
      <h1>Snakes Game</h1>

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

    </main>
  );
}