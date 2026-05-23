import { Router } from "express";
import { prisma } from "../../services/prisma.js";
import { agentContract } from "../../services/blockchain.js";

export const agentRouter = Router();

agentRouter.get("/predictions", async (_req, res) => {
  const predictions = await prisma.agentPrediction.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  res.json({ predictions });
});

agentRouter.get("/accuracy", async (_req, res) => {
  if (agentContract) {
    const [correct, total, accuracyPct] = await agentContract.getAgentAccuracy();
    return res.json({ correct: Number(correct), total: Number(total), accuracyPct: Number(accuracyPct) / 100 });
  }
  const rows = await prisma.agentPrediction.findMany();
  const total = rows.length;
  const correct = rows.filter((row) => row.wasCorrect === true).length;
  return res.json({ correct, total, accuracyPct: total ? (correct / total) * 100 : 0 });
});
