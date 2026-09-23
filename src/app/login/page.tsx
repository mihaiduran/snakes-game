"use client";

import { useState } from "react";
import { login } from "@/services/authService";


export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const data = await login(username, password);

    localStorage.setItem("token", data.access_token);
  }

  
  



  return (
    <main>
      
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

        <button onClick={handleLogin}>
            LOGIN
        </button>
    </main>
  );
}