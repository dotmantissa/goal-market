import { Router } from "express";
import { prisma } from "../../services/prisma.js";

export const leaderboardRouter = Router();

leaderboardRouter.get("/", async (_req, res) => {
  const leaderboard = await prisma.userCache.findMany({
    orderBy: [{ reputationScore: "desc" }],
    take: 100
  });
  res.json({ leaderboard });
});

leaderboardRouter.get("/user/:address", async (req, res) => {
  const user = await prisma.userCache.findUnique({ where: { address: req.params.address.toLowerCase() } });
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user });
});
