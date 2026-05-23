export const CORE_ABI = [
  "function createMarket(string matchId, string home, string away, uint256 kickoff)",
  "function placePrediction(uint256 marketId, uint8 prediction) payable",
  "function lockMarket(uint256 marketId)",
  "function settleMarket(uint256 marketId, uint8 result)",
  "function cancelMarket(uint256 marketId)",
  "function claimWinnings(uint256 marketId)",
  "function getMarket(uint256 marketId) view returns (tuple(uint256 marketId,string matchId,string homeTeam,string awayTeam,uint256 kickoffTime,uint8 status,uint8 result,uint256 totalHome,uint256 totalDraw,uint256 totalAway,uint256 totalPool,uint256 lockedAt,uint256 settledAt),uint256,uint256,uint256)",
  "function getUserPredictions(address user) view returns (tuple(address user,uint256 marketId,uint8 prediction,uint256 stake,bool claimed,uint256 timestamp)[])",
  "event MarketCreated(uint256 indexed marketId, string matchId, uint256 kickoff)",
  "event PredictionPlaced(address indexed user, uint256 indexed marketId, uint8 outcome, uint256 stake)",
  "event MarketLocked(uint256 indexed marketId)",
  "event MarketSettled(uint256 indexed marketId, uint8 result)"
];

export const LEADERBOARD_ABI = [
  "function getTopPredictors(uint256 count) view returns (address[] memory, tuple(uint256 totalPredictions,uint256 correctPredictions,uint256 totalStaked,uint256 totalWon,uint256 streakCurrent,uint256 streakBest,uint256 reputationScore,uint256 rank)[] memory)",
  "function getUserRank(address user) view returns (uint256 rank, tuple(uint256 totalPredictions,uint256 correctPredictions,uint256 totalStaked,uint256 totalWon,uint256 streakCurrent,uint256 streakBest,uint256 reputationScore,uint256 rank) stats, uint256 percentile)",
  "function userStats(address user) view returns (tuple(uint256 totalPredictions,uint256 correctPredictions,uint256 totalStaked,uint256 totalWon,uint256 streakCurrent,uint256 streakBest,uint256 reputationScore,uint256 rank))"
];
