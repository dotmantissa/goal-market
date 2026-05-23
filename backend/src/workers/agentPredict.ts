import { Worker } from "bullmq";
import { connection } from "./queues.js";
import { prisma } from "../services/prisma.js";
import { generateAgentPrediction } from "../services/aiAgent.js";

export function startAgentPredictWorker() {
  return new Worker("agentPredict", async (job) => {
    const { marketId, matchId } = job.data as { marketId: number; matchId: string };
    const match = await prisma.match.findUnique({ where: { id: matchId } });
    if (!match) return;
    return generateAgentPrediction({
      marketId,
      matchId,
      homeTeam: match.homeTeam,
      awayTeam: match.awayTeam,
      stage: match.stage,
      kickoffTime: match.kickoffTime.toISOString(),
      homeOdds: 2.1,
      drawOdds: 3.0,
      awayOdds: 2.9,
      homePercent: 45,
      drawPercent: 25,
      awayPercent: 30,
      homeForm: "W-W-D-W-L",
      awayForm: "D-W-W-L-W"
    });
  }, { connection });
}
