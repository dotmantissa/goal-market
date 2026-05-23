import { Worker } from "bullmq";
import { connection } from "./queues.js";
import { mapScoreToOutcome, settleMarketOnChain } from "../services/oracle.js";
import { getMatchResult } from "../services/footballData.js";
import { prisma } from "../services/prisma.js";
import { emitSocket } from "../services/socket.js";

export function startMarketSettleWorker() {
  return new Worker("marketSettle", async (job) => {
    const { marketId, matchId } = job.data as { marketId: number; matchId: string };
    const matchData = (await getMatchResult(matchId)) as {
      score?: { fullTime?: { home?: number; away?: number } };
    };
    const home = matchData.score?.fullTime?.home ?? 0;
    const away = matchData.score?.fullTime?.away ?? 0;
    const outcome = mapScoreToOutcome(home, away);
    await settleMarketOnChain(marketId, outcome);
    emitSocket("market:settled", { marketId, result: outcome, payoutRatio: 0 });
  }, { connection });
}
