"use client";

import { useState } from "react";
import { login, register } from "@/services/authService";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);
  

  async function handleRegister() {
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
    <main className="text-center">
        <div className="flex flex-col items-center gap-2">
            {registered ? (
                <p>Account created!</p>
            ) : (
                <>
                <h1>CREATE ACCOUNT</h1>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                <button onClick={handleRegister}>
                    SIGN UP
                </button>

                {error && <p>{error}</p>}
                </>
            )}
        </div>

    </main>
  );
}