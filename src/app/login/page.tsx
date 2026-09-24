"use client";

import { useState } from "react";
import { login } from "@/services/authService";
import Link from "next/link";


export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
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
    <main className="text-center">
        
        {loggedIn ? (
            <p>Welcome back, {username}!</p>
        ) : (
            <div className="flex flex-col items-center gap-2">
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

                <button className="border" onClick={handleLogin}>
                    LOGIN
                </button>
                {error && (<p>{error}</p>)}
                <p>
                    New user? <Link className="border" href="/register">Register here</Link>
                </p>
        </div>
        )}      
        
        
    </main>
  );
}