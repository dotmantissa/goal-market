# GoalMarket ⚽📈
> AI-Powered World Cup Prediction Market on X Layer

## What is GoalMarket?
GoalMarket is a decentralized World Cup prediction market where users stake OKB on match outcomes, track live odds, follow a public AI agent, and claim winnings on-chain. It is built for X Layer and designed to make every prediction, settlement, and AI call auditable.

## How it works
1. Connect wallet on X Layer and pick a match market.
2. Stake OKB on HOME_WIN, DRAW, or AWAY_WIN before kickoff lock.
3. After oracle settlement, winning users claim proportional payouts on-chain.

## Architecture
GoalMarket has three layers:
- Smart contracts (`contracts/`): `GoalMarketCore`, `GoalMarketLeaderboard`, `GoalMarketAIAgent`.
- Backend (`backend/`): Express + TypeScript + Prisma + Redis/BullMQ + Socket.io for market orchestration, oracle, and AI flows.
- Frontend (`frontend/`): React + Vite + Tailwind + wagmi/RainbowKit with real-time updates and wallet interactions.

Detailed architecture and end-to-end flow: [docs/architecture.md](docs/architecture.md)

## Contracts (X Layer Testnet)
- GoalMarketCore: `0x...`
- Leaderboard: `0x...`
- AIAgent: `0x...`

## Tech Stack
- Solidity, Hardhat, OpenZeppelin
- Node.js 20, Express 5, TypeScript
- Prisma ORM, PostgreSQL
- Redis + BullMQ
- Socket.io
- Ethers.js v6
- React 18, TypeScript, Vite
- Tailwind CSS
- wagmi v2, viem, RainbowKit
- TanStack Query, Zustand, Framer Motion, Recharts

## Local Development
1. Start infra:
```bash
docker compose up -d
```
2. Contracts:
```bash
cd contracts
npm install
npm test
```
3. Backend:
```bash
cd ../backend
cp .env.example .env
npm install
npm run prisma:generate
npm run dev
```
4. Frontend:
```bash
cd ../frontend
npm install
npm run dev
```
5. Open app:
- Frontend: `http://localhost:5173` (or next available port)
- Backend: `http://localhost:3001`

Live frontend (Vercel): `https://frontend-indol-three-84.vercel.app`

## Team
- Placeholder

## License: MIT
