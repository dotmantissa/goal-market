// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract GoalMarketLeaderboard is AccessControl {
    bytes32 public constant CORE_ROLE = keccak256("CORE_ROLE");

    struct UserStats {
        uint256 totalPredictions;
        uint256 correctPredictions;
        uint256 totalStaked;
        uint256 totalWon;
        uint256 streakCurrent;
        uint256 streakBest;
        uint256 reputationScore;
        uint256 rank;
    }

    mapping(address => UserStats) public userStats;
    address[] public users;
    mapping(address => bool) public hasUser;

    event UserStatsUpdated(address indexed user, bool correct, uint256 staked, uint256 won, uint256 score);

    constructor(address admin) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
    }

    function updateUserStats(address user, bool correct, uint256 staked, uint256 won) external onlyRole(CORE_ROLE) {
        if (!hasUser[user]) {
            hasUser[user] = true;
            users.push(user);
        }

        UserStats storage stats = userStats[user];
        stats.totalPredictions += 1;
        stats.totalStaked += staked;
        stats.totalWon += won;

        if (correct) {
            stats.correctPredictions += 1;
            stats.streakCurrent += 1;
            if (stats.streakCurrent > stats.streakBest) {
                stats.streakBest = stats.streakCurrent;
            }
        } else {
            stats.streakCurrent = 0;
        }

        stats.reputationScore = _calculateScore(stats);
        _updateRanks();

        emit UserStatsUpdated(user, correct, staked, won, stats.reputationScore);
    }

    function getTopPredictors(uint256 count) external view returns (address[] memory, UserStats[] memory) {
        uint256 n = users.length;
        if (count > n) count = n;
        address[] memory topUsers = new address[](count);
        UserStats[] memory topStats = new UserStats[](count);

        for (uint256 i = 0; i < count; i++) {
            (address best, uint256 score) = _bestExcluding(topUsers, i);
            if (score == 0 && userStats[best].totalPredictions == 0) {
                break;
            }
            topUsers[i] = best;
            topStats[i] = userStats[best];
        }
        return (topUsers, topStats);
    }

    function getUserRank(address user) external view returns (uint256 rank, UserStats memory stats, uint256 percentile) {
        stats = userStats[user];
        rank = stats.rank;
        if (users.length == 0 || rank == 0) {
            return (rank, stats, 0);
        }
        percentile = ((users.length - rank + 1) * 10000) / users.length;
    }

    function _calculateScore(UserStats memory stats) internal pure returns (uint256) {
        if (stats.totalPredictions == 0) return 0;
        uint256 accuracyScaled = (stats.correctPredictions * 10000) / stats.totalPredictions;
        uint256 volumeFactor = _log2(stats.totalStaked + 1) + 1;
        return (accuracyScaled * volumeFactor) + (stats.streakCurrent * 50);
    }

    function _log2(uint256 x) internal pure returns (uint256 y) {
        while (x > 1) {
            x >>= 1;
            y++;
        }
    }

    function _updateRanks() internal {
        uint256 n = users.length;
        for (uint256 i = 0; i < n; i++) {
            uint256 rank = 1;
            uint256 score = userStats[users[i]].reputationScore;
            for (uint256 j = 0; j < n; j++) {
                if (userStats[users[j]].reputationScore > score) {
                    rank++;
                }
            }
            userStats[users[i]].rank = rank;
        }
    }

    function _bestExcluding(address[] memory excluded, uint256 excludedCount) internal view returns (address, uint256) {
        address best;
        uint256 bestScore = 0;
        for (uint256 i = 0; i < users.length; i++) {
            address user = users[i];
            bool skip;
            for (uint256 j = 0; j < excludedCount; j++) {
                if (excluded[j] == user) {
                    skip = true;
                    break;
                }
            }
            if (skip) continue;
            uint256 score = userStats[user].reputationScore;
            if (score > bestScore) {
                bestScore = score;
                best = user;
            }
        }
        return (best, bestScore);
    }
}
