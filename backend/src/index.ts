import cors from "cors";
import express from "express";
import { createServer } from "node:http";
import { env } from "./config/env.js";
import { apiRateLimit } from "./api/middleware/rateLimit.js";
import { withCache } from "./api/middleware/cache.js";
import { matchesRouter } from "./api/routes/matches.js";
import { marketsRouter } from "./api/routes/markets.js";
import { predictionsRouter } from "./api/routes/predictions.js";
import { leaderboardRouter } from "./api/routes/leaderboard.js";
import { agentRouter } from "./api/routes/agent.js";
import { oracleRouter } from "./api/routes/oracle.js";
import { initSocket } from "./services/socket.js";
import { startContractEventListeners } from "./services/events.js";
import { startScheduler } from "./services/scheduler.js";
import { startMarketLockWorker } from "./workers/marketLock.js";
import { startMarketSettleWorker } from "./workers/marketSettle.js";
import { startOddsSyncWorker } from "./workers/oddsSync.js";
import { startAgentPredictWorker } from "./workers/agentPredict.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(apiRateLimit);

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/matches", withCache(45), matchesRouter);
app.use("/api/markets", withCache(15), marketsRouter);
app.use("/api/predictions", withCache(15), predictionsRouter);
app.use("/api/leaderboard", withCache(20), leaderboardRouter);
app.use("/api/agent", withCache(20), agentRouter);
app.use("/api/oracle", oracleRouter);

const server = createServer(app);
initSocket(server);
startContractEventListeners();
startScheduler();
startMarketLockWorker();
startMarketSettleWorker();
startOddsSyncWorker();
startAgentPredictWorker();

server.listen(env.PORT, () => {
  console.log(`GoalMarket backend listening on :${env.PORT}`);
});
