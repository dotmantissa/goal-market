# GoalMarket Architecture

GoalMarket is a three-layer system:

1. `contracts/` (Hardhat + Solidity): on-chain prediction markets, AI agent logging, and leaderboard scoring on X Layer.
2. `backend/` (Node.js + Express + TypeScript): oracle orchestration, live score polling, AI prediction generation, queue workers, DB/cache sync, and Socket.io fanout.
3. `frontend/` (React + Vite + TypeScript): wallet-connected UX with live odds, market pages, leaderboard, and AI agent views.

## Data Flow

1. Admin creates market in backend/or script, backend calls `GoalMarketCore.createMarket`.
2. Scheduler queues `lockMarket` at kickoff.
3. Football data polling updates live match state every 60s.
4. Socket.io pushes score and status updates to clients.
5. At match finish, oracle resolves outcome and calls `settleMarket`.
6. Contract events (`MarketLocked`, `MarketSettled`, `PredictionPlaced`) are consumed by backend listeners.
7. Backend updates Prisma tables and emits real-time socket events.
8. Frontend invalidates React Query caches and re-renders instantly.
9. Users claim with `claimWinnings` directly through wallet transactions.

## AI Agent Flow

1. BullMQ `agentPredict` runs 2h pre-kickoff.
2. Backend collects odds/pool + form context.
3. AI output is parsed into canonical JSON.
4. Reasoning is pinned to IPFS via Pinata (when configured).
5. `GoalMarketAIAgent.recordAgentPrediction` writes on-chain.
6. Backend emits `agent:prediction`; UI updates in real time.
