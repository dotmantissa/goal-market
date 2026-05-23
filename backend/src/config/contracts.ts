export const goalMarketCoreAbi = [
  "function settleMarket(uint256 marketId, uint8 result)",
  "function lockMarket(uint256 marketId)",
  "function getMarket(uint256 marketId) view returns (tuple(uint256 marketId,string matchId,string homeTeam,string awayTeam,uint256 kickoffTime,uint8 status,uint8 result,uint256 totalHome,uint256 totalDraw,uint256 totalAway,uint256 totalPool,uint256 lockedAt,uint256 settledAt),uint256,uint256,uint256)",
  "function getMarketOdds(uint256 marketId) view returns (uint256,uint256,uint256)",
  "event MarketSettled(uint256 indexed marketId, uint8 result)",
  "event MarketLocked(uint256 indexed marketId)",
  "event PredictionPlaced(address indexed user, uint256 indexed marketId, uint8 outcome, uint256 stake)"
];

export const goalMarketLeaderboardAbi = [
  "function updateUserStats(address user, bool correct, uint256 staked, uint256 won)",
  "function getTopPredictors(uint256 count) view returns (address[] memory, tuple(uint256 totalPredictions,uint256 correctPredictions,uint256 totalStaked,uint256 totalWon,uint256 streakCurrent,uint256 streakBest,uint256 reputationScore,uint256 rank)[] memory)",
  "function userStats(address user) view returns (tuple(uint256 totalPredictions,uint256 correctPredictions,uint256 totalStaked,uint256 totalWon,uint256 streakCurrent,uint256 streakBest,uint256 reputationScore,uint256 rank))"
];

export const goalMarketAgentAbi = [
  "function recordAgentPrediction(uint256 marketId, uint8 pred, uint256 confidence, string ipfsHash)",
  "function resolveAgentPrediction(uint256 marketId, bool correct)",
  "function getAgentAccuracy() view returns (uint256 correct, uint256 total, uint256 accuracyPct)"
];
