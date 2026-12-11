export async function login(username: string, password: string) {
  const response = await fetch("http://localhost:3001/auth/login", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      username: username,
      password: password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
}

export async function register(username: string, password: string) {
  const response = await fetch("http://localhost:3001/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
}

export function getUsername(): string | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));

    if (!payload.exp || Date.now() >= payload.exp * 1000) {
      logout();
      return null;
    }

    return payload.username;
  } catch {
    logout();
    return null;
  }
}

export function logout() {
  localStorage.removeItem("token");
}
