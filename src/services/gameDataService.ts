export async function getLeaderboard() {
  const response = await fetch(
    "http://localhost:3001/game-data/score/leaderboard",
  );

  const data = await response.json();

  return data;
}
