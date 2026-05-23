import { Router } from "express";
import { prisma } from "../../services/prisma.js";

export const predictionsRouter = Router();

predictionsRouter.get("/user/:address", async (req, res) => {
  const address = req.params.address.toLowerCase();
  const cached = await prisma.userCache.findUnique({ where: { address } });
  return res.json({ user: cached });
});
