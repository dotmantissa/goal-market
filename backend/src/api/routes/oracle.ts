import { Router } from "express";
import { requireInternalAuth } from "../middleware/auth.js";
import { settleMarketOnChain } from "../../services/oracle.js";

export const oracleRouter = Router();

oracleRouter.post("/settle", requireInternalAuth, async (req, res) => {
  const { marketId, outcome } = req.body as { marketId: number; outcome: 1 | 2 | 3 };
  const result = await settleMarketOnChain(marketId, outcome);
  return res.json({ ok: true, ...result });
});
