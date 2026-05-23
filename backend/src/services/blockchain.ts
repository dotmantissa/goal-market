import { ethers } from "ethers";
import { env } from "../config/env.js";
import { goalMarketAgentAbi, goalMarketCoreAbi, goalMarketLeaderboardAbi } from "../config/contracts.js";

export const provider = new ethers.JsonRpcProvider(env.XLAYER_RPC);
export const oracleWallet = new ethers.Wallet(env.ORACLE_PRIVATE_KEY, provider);
export const agentWallet = env.AGENT_PRIVATE_KEY ? new ethers.Wallet(env.AGENT_PRIVATE_KEY, provider) : oracleWallet;

export const coreContract = env.CONTRACT_CORE
  ? new ethers.Contract(env.CONTRACT_CORE, goalMarketCoreAbi, oracleWallet)
  : null;

export const leaderboardContract = env.CONTRACT_LEADERBOARD
  ? new ethers.Contract(env.CONTRACT_LEADERBOARD, goalMarketLeaderboardAbi, oracleWallet)
  : null;

export const agentContract = env.CONTRACT_AGENT
  ? new ethers.Contract(env.CONTRACT_AGENT, goalMarketAgentAbi, agentWallet)
  : null;
