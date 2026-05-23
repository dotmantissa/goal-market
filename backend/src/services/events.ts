import { coreContract } from "./blockchain.js";
import { prisma } from "./prisma.js";
import { emitSocket } from "./socket.js";

export function startContractEventListeners() {
  if (!coreContract) return;

  coreContract.on("MarketSettled", async (marketId: bigint, result: number) => {
    const id = Number(marketId);
    await prisma.match.updateMany({
      where: { marketId: id },
      data: { status: "FINISHED" }
    });
    emitSocket("market:settled", { marketId: id, result, payoutRatio: 0 });
  });

  coreContract.on("MarketLocked", async (marketId: bigint) => {
    const id = Number(marketId);
    await prisma.match.updateMany({
      where: { marketId: id },
      data: { status: "LIVE" }
    });
    emitSocket("market:locked", { marketId: id });
  });

  coreContract.on("PredictionPlaced", (user: string, marketId: bigint, outcome: number, stake: bigint) => {
    emitSocket("market:prediction", {
      user,
      marketId: Number(marketId),
      outcome,
      stake: stake.toString()
    });
  });
}
