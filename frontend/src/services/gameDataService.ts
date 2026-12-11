export async function getLeaderboard() {
  const response = await fetch(
    "http://localhost:3001/game-data/score/leaderboard",
  );

  const data = await response.json();

  return data;
}

export async function updateGameData(username: string, score: number) {
  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:3001/game-data", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ username, score }),
  });

  const data = await response.json();
  return data;
}
