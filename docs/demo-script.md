# GoalMarket Demo Script

## 1) Open App
- Navigate to the live site.
- Point out the live score ticker in the navbar and X Layer wallet connect.

## 2) Open a Market
- Go to `/markets`, open a market detail.
- Show market context, odds movement, and AI card.

## 3) Place Prediction
- Connect MetaMask/OKX Wallet on X Layer Testnet (Chain ID 195).
- Select outcome, enter stake, submit transaction.

## 4) Show Live AI Prediction
- Trigger `agentPredict` job (or manual backend endpoint).
- Show `agent:prediction` event appearing on UI in real time.

## 5) Leaderboard
- Open `/leaderboard`.
- Show rank, score ordering, and update behavior.

## 6) Settlement + Claim
- Trigger settle flow (oracle path).
- Show market settled state and run claim transaction.

## 7) Close
- Open `/agent` page.
- Show accuracy card and on-chain/IPFS proof links.
