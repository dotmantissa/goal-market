import { Router } from "express";
import { prisma } from "../../services/prisma.js";

export const marketsRouter = Router();

marketsRouter.get("/", async (_req, res) => {
  const markets = await prisma.match.findMany({ where: { marketId: { not: null } }, orderBy: { kickoffTime: "asc" } });
  res.json({ markets });
});

marketsRouter.get("/:id/odds", async (req, res) => {
  const marketId = Number(req.params.id);
  const odds = await prisma.cachedOdds.findUnique({ where: { marketId } });
  if (!odds) return res.status(404).json({ error: "Odds not found" });
  return res.json({ odds });
});
