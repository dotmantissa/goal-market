import { Worker } from "bullmq";
import { connection } from "./queues.js";
import { coreContract } from "../services/blockchain.js";
import { prisma } from "../services/prisma.js";
import { emitSocket } from "../services/socket.js";

export function startOddsSyncWorker() {
  return new Worker("oddsSync", async (job) => {
    const { matchId } = job.data as { matchId: string };
    const match = await prisma.match.findUnique({ where: { id: matchId } });
    if (!match?.marketId || !coreContract) return;
    const odds = await coreContract.getMarketOdds(BigInt(match.marketId));
    const market = await coreContract.getMarket(BigInt(match.marketId));
    const totalPool = market[0]?.totalPool?.toString?.() ?? "0";
    const cached = await prisma.cachedOdds.upsert({
      where: { marketId: match.marketId },
      update: {
        homeOdds: Number(odds[0]) / 1000,
        drawOdds: Number(odds[1]) / 1000,
        awayOdds: Number(odds[2]) / 1000,
        totalPool
      },
      create: {
        marketId: match.marketId,
        homeOdds: Number(odds[0]) / 1000,
        drawOdds: Number(odds[1]) / 1000,
        awayOdds: Number(odds[2]) / 1000,
        totalPool
      }
    });
    emitSocket("market:oddsUpdate", { marketId: match.marketId, homeOdds: cached.homeOdds, drawOdds: cached.drawOdds, awayOdds: cached.awayOdds, totalPool: cached.totalPool });
  }, { connection });
}
