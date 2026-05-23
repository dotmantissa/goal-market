import { Worker } from "bullmq";
import { connection } from "./queues.js";
import { lockMarketOnChain } from "../services/oracle.js";
import { emitSocket } from "../services/socket.js";

export function startMarketLockWorker() {
  return new Worker("marketLock", async (job) => {
    const { marketId, matchId } = job.data as { marketId: number; matchId: string };
    await lockMarketOnChain(marketId);
    emitSocket("market:locked", { marketId, matchId });
  }, { connection });
}
