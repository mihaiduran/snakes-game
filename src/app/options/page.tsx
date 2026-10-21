import Link from "next/link";

export default function OptionsPage() {
  return (
    <main className="text-center">
      <h1>Options</h1>

      <Link href="/">
        <button className="border">
          BACK
        </button>
      </Link>
    </main>
  );
} 