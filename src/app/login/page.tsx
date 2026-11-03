"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/authService";
import Link from "next/link";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [selectedButton, setSelectedButton] = useState(0);
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        router.push("/");
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const data = await login(username, password);

      localStorage.setItem("token", data.access_token);
      setLoggedIn(true);
      setError("");
      window.location.href = "/";
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-48px)] flex-col items-center justify-center gap-8 px-6 text-center">
      {loggedIn ? (
        <p>WELCOME BACK, {username}!</p>
      ) : (
        <>
          <h1 className="text-5xl">LOGIN</h1>

          <form
            onSubmit={handleLogin}
            className="flex w-full max-w-sm flex-col items-stretch gap-5"
          >
            <label className="flex flex-col items-start gap-2 text-xs">
              USERNAME
              <input
                className="w-full border border-foreground/30 bg-background px-4 py-3 text-xs outline-none transition-colors focus:border-foreground"
                type="text"
                name="username"
                autoComplete="username"
                placeholder="ENTER YOUR USERNAME"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </label>

            <label className="flex flex-col items-start gap-2 text-xs">
              PASSWORD
              <input
                className="w-full border border-foreground/30 bg-background px-4 py-3 text-xs outline-none transition-colors focus:border-foreground"
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="ENTER YOUR PASSWORD"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            <button
              type="submit"
              onMouseEnter={() => setSelectedButton(0)}
              className="group mt-2 cursor-pointer transition-transform duration-100 hover:scale-110 active:scale-95"
            >
              <span className={selectedButton === 0 ? "visible" : "invisible"}>
                &gt;{" "}
              </span>
              LOGIN
              <span className={selectedButton === 0 ? "visible" : "invisible"}>
                {" "}
                &lt;
              </span>
            </button>

            {error && (
              <p
                role="alert"
                className="border border-apple/60 px-3 py-2 text-xs text-apple"
              >
                {error}
              </p>
            )}
          </form>

          <p className="text-xs">
            New Player?{" "}
            <Link
              href="/register"
              className="inline-block transition-transform duration-100 hover:scale-110"
            >
              REGISTER
            </Link>
          </p>
        </>
      )}
    </main>
  );
}
