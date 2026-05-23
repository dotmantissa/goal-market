import { coreContract } from "./blockchain.js";
import { emitSocket } from "./socket.js";

export type OracleOutcome = 1 | 2 | 3;

export function mapScoreToOutcome(home: number, away: number): OracleOutcome {
  if (home > away) return 1;
  if (home < away) return 3;
  return 2;
}

export async function settleMarketOnChain(marketId: number, outcome: OracleOutcome) {
  if (!coreContract) {
    emitSocket("market:settled", { marketId, result: outcome, payoutRatio: 0, offline: true });
    return { txHash: null, confirmed: false };
  }

  const tx = await coreContract.settleMarket(BigInt(marketId), outcome);
  const receipt = await tx.wait(2);
  emitSocket("market:settled", { marketId, result: outcome, payoutRatio: 0, txHash: tx.hash });
  return { txHash: tx.hash, confirmed: Boolean(receipt?.status) };
}

export async function lockMarketOnChain(marketId: number) {
  if (!coreContract) {
    emitSocket("market:locked", { marketId, offline: true });
    return { txHash: null, confirmed: false };
  }
  const tx = await coreContract.lockMarket(BigInt(marketId));
  const receipt = await tx.wait(1);
  emitSocket("market:locked", { marketId, txHash: tx.hash });
  return { txHash: tx.hash, confirmed: Boolean(receipt?.status) };
}
