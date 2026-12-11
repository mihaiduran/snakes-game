"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { login, register } from "@/services/authService";
import Link from "next/link";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);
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

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await register(username, password);

      const data = await login(username, password);
      localStorage.setItem("token", data.access_token);

      window.location.href = "/";

      setRegistered(true);
      setError("");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-48px)] flex-col items-center justify-center gap-8 px-6 text-center">
      {registered ? (
        <p>ACCOUNT CREATED!</p>
      ) : (
        <>
          <h1 className="text-5xl">CREATE ACCOUNT</h1>

          <form
            onSubmit={handleRegister}
            className="flex w-full max-w-sm flex-col items-stretch gap-5"
          >
            <label className="flex flex-col items-start gap-2 text-xs">
              USERNAME
              <input
                className="w-full border border-foreground/30 bg-background px-4 py-3 text-xs outline-none transition-colors focus:border-foreground"
                type="text"
                name="username"
                autoComplete="username"
                placeholder="CHOOSE A USERNAME"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                maxLength={12}
                required
              />
            </label>
            <i className="text-left text-[10px]">
              SUGGESTED: USE YOUR FIRST NAME
            </i>

            <label className="flex flex-col items-start gap-2 text-xs">
              PASSWORD
              <input
                className="w-full border border-foreground/30 bg-background px-4 py-3 text-xs outline-none transition-colors focus:border-foreground"
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="CHOOSE A PASSWORD"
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
              SIGN UP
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
            Aready a Player?{" "}
            <Link
              href="/login"
              className="inline-block transition-transform duration-100 hover:scale-110"
            >
              LOGIN
            </Link>
          </p>
        </>
      )}
    </main>
  );
}
