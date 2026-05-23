import cron from "node-cron";
import { getMatches, getLiveScores } from "./footballData.js";
import { prisma } from "./prisma.js";
import { queueMarketLock, queueMarketSettle, queueOddsSync, queueAgentPredict } from "../workers/queues.js";
import { emitSocket } from "./socket.js";

export function startScheduler() {
  cron.schedule("*/1 * * * *", async () => {
    const matches = await getMatches();
    const items = matches.matches ?? [];
    for (const match of items) {
      const kickoff = new Date(match.utcDate).getTime();
      const now = Date.now();
      const minutesToKickoff = Math.round((kickoff - now) / 60000);
      const existing = await prisma.match.upsert({
        where: { id: String(match.id) },
        update: {
          homeTeam: match.homeTeam.name,
          awayTeam: match.awayTeam.name,
          kickoffTime: new Date(match.utcDate),
          venue: match?.venue ?? "TBD",
          stage: match.stage ?? "Group Stage",
          status: match.status,
          homeScore: match.score?.fullTime?.home,
          awayScore: match.score?.fullTime?.away
        },
        create: {
          id: String(match.id),
          homeTeam: match.homeTeam.name,
          awayTeam: match.awayTeam.name,
          homeFlag: match.homeTeam.tla ?? "",
          awayFlag: match.awayTeam.tla ?? "",
          kickoffTime: new Date(match.utcDate),
          venue: match?.venue ?? "TBD",
          stage: match.stage ?? "Group Stage",
          status: match.status,
          homeScore: match.score?.fullTime?.home,
          awayScore: match.score?.fullTime?.away
        }
      });
      if (minutesToKickoff <= 0 && minutesToKickoff > -2 && existing.marketId != null) {
        await queueMarketLock.add("lock", { marketId: existing.marketId, matchId: existing.id });
      }
      if (minutesToKickoff === 120 && existing.marketId != null) {
        await queueAgentPredict.add("predict", { marketId: existing.marketId, matchId: existing.id });
      }
    }
  });

  cron.schedule("*/1 * * * *", async () => {
    const live = await getLiveScores();
    const items = live.matches ?? [];
    for (const match of items) {
      emitSocket("match:scoreUpdate", {
        matchId: String(match.id),
        homeScore: match.score?.fullTime?.home ?? 0,
        awayScore: match.score?.fullTime?.away ?? 0,
        minute: match.minute ?? null
      });
      emitSocket("match:live", { matchId: String(match.id) });
      queueOddsSync.add("sync", { matchId: String(match.id) });
      if (match.status === "FINISHED") {
        const stored = await prisma.match.findUnique({ where: { id: String(match.id) } });
        if (stored?.marketId != null) {
          await queueMarketSettle.add("settle", { marketId: stored.marketId, matchId: stored.id });
        }
      }
    }
  });

  cron.schedule("*/15 * * * * *", async () => {
    const openMarkets = await prisma.match.findMany({
      where: { marketId: { not: null }, status: "SCHEDULED" },
      select: { id: true }
    });
    for (const market of openMarkets) {
      await queueOddsSync.add("sync", { matchId: market.id });
    }
  });
}
