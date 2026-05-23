import { env } from "../config/env.js";
import { redis } from "./redis.js";

const BASE = "https://api.football-data.org/v4";

async function fetchFootball(path: string) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      "X-Auth-Token": env.FOOTBALL_API_KEY
    }
  });
  if (!res.ok) {
    throw new Error(`football-data error: ${res.status}`);
  }
  return res.json();
}

export async function getMatches() {
  const key = "football:matches:season2026";
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const data = await fetchFootball("/competitions/WC/matches?season=2026");
  await redis.set(key, JSON.stringify(data), "EX", 45);
  return data;
}

export async function getLiveScores() {
  const key = "football:matches:live";
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const data = await fetchFootball("/competitions/WC/matches?status=LIVE");
  await redis.set(key, JSON.stringify(data), "EX", 45);
  return data;
}

export async function getMatchResult(matchId: string | number) {
  return fetchFootball(`/matches/${matchId}`);
}
