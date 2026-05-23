// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "./GoalMarketLeaderboard.sol";

contract GoalMarketCore is AccessControl {
    bytes32 public constant ORACLE_ROLE = keccak256("ORACLE_ROLE");
    uint256 public constant FEE_BPS = 300;
    uint256 public constant BPS_DENOMINATOR = 10000;
    uint256 public constant MIN_STAKE = 1e15;

    enum MarketStatus {
        OPEN,
        LOCKED,
        SETTLED,
        CANCELLED
    }

    enum Outcome {
        PENDING,
        HOME_WIN,
        DRAW,
        AWAY_WIN
    }

    struct Market {
        uint256 marketId;
        string matchId;
        string homeTeam;
        string awayTeam;
        uint256 kickoffTime;
        MarketStatus status;
        Outcome result;
        uint256 totalHome;
        uint256 totalDraw;
        uint256 totalAway;
        uint256 totalPool;
        uint256 lockedAt;
        uint256 settledAt;
    }

    struct Prediction {
        address user;
        uint256 marketId;
        Outcome prediction;
        uint256 stake;
        bool claimed;
        uint256 timestamp;
    }

    GoalMarketLeaderboard public leaderboard;
    uint256 public nextMarketId;
    uint256 public protocolFeesAccrued;

    mapping(uint256 => Market) public markets;
    mapping(uint256 => mapping(address => Prediction)) public userPredictionByMarket;
    mapping(address => uint256[]) private userMarketIds;
    mapping(uint256 => address[]) public marketParticipants;
    mapping(uint256 => mapping(address => bool)) public hasParticipated;

    event MarketCreated(uint256 indexed marketId, string matchId, uint256 kickoff);
    event PredictionPlaced(address indexed user, uint256 indexed marketId, uint8 outcome, uint256 stake);
    event MarketLocked(uint256 indexed marketId);
    event MarketSettled(uint256 indexed marketId, uint8 result);
    event WinningsClaimed(address indexed user, uint256 indexed marketId, uint256 amount);

    constructor(address admin, address oracle, address leaderboardAddress) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(ORACLE_ROLE, oracle);
        leaderboard = GoalMarketLeaderboard(leaderboardAddress);
    }

    function createMarket(
        string calldata matchId,
        string calldata home,
        string calldata away,
        uint256 kickoff
    ) external onlyRole(ORACLE_ROLE) {
        require(kickoff > block.timestamp, "Kickoff in past");
        uint256 marketId = nextMarketId++;
        markets[marketId] = Market({
            marketId: marketId,
            matchId: matchId,
            homeTeam: home,
            awayTeam: away,
            kickoffTime: kickoff,
            status: MarketStatus.OPEN,
            result: Outcome.PENDING,
            totalHome: 0,
            totalDraw: 0,
            totalAway: 0,
            totalPool: 0,
            lockedAt: 0,
            settledAt: 0
        });
        emit MarketCreated(marketId, matchId, kickoff);
    }

    function placePrediction(uint256 marketId, Outcome prediction) external payable {
        require(msg.value >= MIN_STAKE, "Stake too low");
        require(prediction != Outcome.PENDING, "Invalid outcome");
        Market storage market = markets[marketId];
        require(market.kickoffTime > 0, "Market missing");
        require(market.status == MarketStatus.OPEN, "Market not open");
        require(block.timestamp < market.kickoffTime, "Betting closed");
        require(userPredictionByMarket[marketId][msg.sender].timestamp == 0, "Already predicted");

        userPredictionByMarket[marketId][msg.sender] = Prediction({
            user: msg.sender,
            marketId: marketId,
            prediction: prediction,
            stake: msg.value,
            claimed: false,
            timestamp: block.timestamp
        });
        userMarketIds[msg.sender].push(marketId);
        if (!hasParticipated[marketId][msg.sender]) {
            hasParticipated[marketId][msg.sender] = true;
            marketParticipants[marketId].push(msg.sender);
        }

        if (prediction == Outcome.HOME_WIN) market.totalHome += msg.value;
        if (prediction == Outcome.DRAW) market.totalDraw += msg.value;
        if (prediction == Outcome.AWAY_WIN) market.totalAway += msg.value;
        market.totalPool += msg.value;
        emit PredictionPlaced(msg.sender, marketId, uint8(prediction), msg.value);
    }

    function lockMarket(uint256 marketId) external {
        Market storage market = markets[marketId];
        require(market.kickoffTime > 0, "Market missing");
        require(market.status == MarketStatus.OPEN, "Not open");
        require(block.timestamp >= market.kickoffTime, "Too early");
        market.status = MarketStatus.LOCKED;
        market.lockedAt = block.timestamp;
        emit MarketLocked(marketId);
    }

    function settleMarket(uint256 marketId, Outcome result) external onlyRole(ORACLE_ROLE) {
        require(result != Outcome.PENDING, "Invalid result");
        Market storage market = markets[marketId];
        require(market.status == MarketStatus.LOCKED, "Not locked");
        market.status = MarketStatus.SETTLED;
        market.result = result;
        market.settledAt = block.timestamp;
        _updateLeaderboard(marketId, result);
        emit MarketSettled(marketId, uint8(result));
    }

    function claimWinnings(uint256 marketId) external {
        Market storage market = markets[marketId];
        require(market.status == MarketStatus.SETTLED, "Not settled");
        Prediction storage pred = userPredictionByMarket[marketId][msg.sender];
        require(pred.timestamp > 0, "No prediction");
        require(!pred.claimed, "Already claimed");

        uint256 winningPool = _winningPool(market);
        require(winningPool > 0, "No winners");
        require(pred.prediction == market.result, "Not winner");

        uint256 fee = (market.totalPool * FEE_BPS) / BPS_DENOMINATOR;
        uint256 netPool = market.totalPool - fee;
        uint256 payout = (pred.stake * netPool) / winningPool;
        pred.claimed = true;

        protocolFeesAccrued += (fee * pred.stake) / winningPool;
        (bool ok, ) = payable(msg.sender).call{value: payout}("");
        require(ok, "Transfer failed");

        emit WinningsClaimed(msg.sender, marketId, payout);
    }

    function claimRefundCancelled(uint256 marketId) external {
        Market storage market = markets[marketId];
        require(market.status == MarketStatus.CANCELLED, "Not cancelled");
        Prediction storage pred = userPredictionByMarket[marketId][msg.sender];
        require(pred.timestamp > 0, "No prediction");
        require(!pred.claimed, "Already claimed");
        pred.claimed = true;
        (bool ok, ) = payable(msg.sender).call{value: pred.stake}("");
        require(ok, "Refund failed");
    }

    function cancelMarket(uint256 marketId) external onlyRole(ORACLE_ROLE) {
        Market storage market = markets[marketId];
        require(
            market.status == MarketStatus.OPEN || market.status == MarketStatus.LOCKED,
            "Bad status"
        );
        market.status = MarketStatus.CANCELLED;
        market.settledAt = block.timestamp;
    }

    function markLosingPrediction(uint256 marketId, address user) external onlyRole(ORACLE_ROLE) {
        Market storage market = markets[marketId];
        require(market.status == MarketStatus.SETTLED, "Not settled");
        Prediction storage pred = userPredictionByMarket[marketId][user];
        require(pred.timestamp > 0, "No prediction");
        leaderboard.updateUserStats(user, pred.prediction == market.result, pred.stake, 0);
    }

    function getMarketOdds(uint256 marketId) public view returns (uint256, uint256, uint256) {
        Market storage market = markets[marketId];
        if (market.totalPool == 0) return (0, 0, 0);

        uint256 fee = (market.totalPool * FEE_BPS) / BPS_DENOMINATOR;
        uint256 netPool = market.totalPool - fee;

        uint256 homeOdds = market.totalHome > 0 ? (netPool * 1000) / market.totalHome : 0;
        uint256 drawOdds = market.totalDraw > 0 ? (netPool * 1000) / market.totalDraw : 0;
        uint256 awayOdds = market.totalAway > 0 ? (netPool * 1000) / market.totalAway : 0;
        return (homeOdds, drawOdds, awayOdds);
    }

    function getUserPredictions(address user) external view returns (Prediction[] memory) {
        uint256[] memory ids = userMarketIds[user];
        Prediction[] memory preds = new Prediction[](ids.length);
        for (uint256 i = 0; i < ids.length; i++) {
            preds[i] = userPredictionByMarket[ids[i]][user];
        }
        return preds;
    }

    function getMarket(uint256 marketId) external view returns (Market memory, uint256, uint256, uint256) {
        Market memory market = markets[marketId];
        (uint256 homeOdds, uint256 drawOdds, uint256 awayOdds) = getMarketOdds(marketId);
        return (market, homeOdds, drawOdds, awayOdds);
    }

    function _winningPool(Market memory market) internal pure returns (uint256) {
        if (market.result == Outcome.HOME_WIN) return market.totalHome;
        if (market.result == Outcome.DRAW) return market.totalDraw;
        if (market.result == Outcome.AWAY_WIN) return market.totalAway;
        return 0;
    }

    function _updateLeaderboard(uint256 marketId, Outcome result) internal {
        address[] storage participants = marketParticipants[marketId];
        Market storage market = markets[marketId];
        for (uint256 i = 0; i < participants.length; i++) {
            address user = participants[i];
            Prediction storage pred = userPredictionByMarket[marketId][user];
            bool correct = pred.prediction == result;
            leaderboard.updateUserStats(user, correct, pred.stake, correct ? _previewPayout(market, pred.stake) : 0);
        }
    }

    function _previewPayout(Market storage market, uint256 stake) internal view returns (uint256) {
        uint256 winningPool = _winningPool(market);
        if (winningPool == 0) return 0;
        uint256 fee = (market.totalPool * FEE_BPS) / BPS_DENOMINATOR;
        uint256 netPool = market.totalPool - fee;
        return (stake * netPool) / winningPool;
    }
}
