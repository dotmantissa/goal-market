import { Queue } from "bullmq";
import { redis } from "../services/redis.js";

export const connection = redis;
export const queueMarketLock = new Queue("marketLock", { connection });
export const queueMarketSettle = new Queue("marketSettle", { connection });
export const queueOddsSync = new Queue("oddsSync", { connection });
export const queueAgentPredict = new Queue("agentPredict", { connection });
