import { Router } from "express";
import { prisma } from "../../services/prisma.js";

export const matchesRouter = Router();

matchesRouter.get("/", async (_req, res) => {
  const matches = await prisma.match.findMany({ orderBy: { kickoffTime: "asc" } });
  res.json({ matches });
});

matchesRouter.get("/:id", async (req, res) => {
  const match = await prisma.match.findUnique({ where: { id: req.params.id } });
  if (!match) return res.status(404).json({ error: "Match not found" });
  return res.json({ match });
});
