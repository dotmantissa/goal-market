// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract GoalMarketAIAgent is AccessControl {
    bytes32 public constant AGENT_ROLE = keccak256("AGENT_ROLE");

    enum Outcome {
        PENDING,
        HOME_WIN,
        DRAW,
        AWAY_WIN
    }

    struct AgentPrediction {
        uint256 marketId;
        Outcome prediction;
        uint256 confidence;
        string reasoning;
        uint256 timestamp;
        bool wasCorrect;
        bool resolved;
    }

    mapping(uint256 => AgentPrediction) public agentPredictions;
    uint256 public totalPredictions;
    uint256 public correctPredictions;

    event AgentPredictionRecorded(uint256 indexed marketId, uint8 prediction, uint256 confidence, string reasoning);
    event AgentPredictionResolved(uint256 indexed marketId, bool correct);

    constructor(address admin, address agent) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(AGENT_ROLE, agent);
    }

    function recordAgentPrediction(
        uint256 marketId,
        Outcome pred,
        uint256 confidence,
        string calldata ipfsHash
    ) external onlyRole(AGENT_ROLE) {
        require(confidence <= 100, "Confidence > 100");
        require(agentPredictions[marketId].timestamp == 0, "Already recorded");
        agentPredictions[marketId] = AgentPrediction({
            marketId: marketId,
            prediction: pred,
            confidence: confidence,
            reasoning: ipfsHash,
            timestamp: block.timestamp,
            wasCorrect: false,
            resolved: false
        });
        totalPredictions += 1;
        emit AgentPredictionRecorded(marketId, uint8(pred), confidence, ipfsHash);
    }

    function resolveAgentPrediction(uint256 marketId, bool correct) external onlyRole(AGENT_ROLE) {
        AgentPrediction storage pred = agentPredictions[marketId];
        require(pred.timestamp > 0, "Prediction missing");
        require(!pred.resolved, "Already resolved");
        pred.resolved = true;
        pred.wasCorrect = correct;
        if (correct) correctPredictions += 1;
        emit AgentPredictionResolved(marketId, correct);
    }

    function getAgentAccuracy() external view returns (uint256 correct, uint256 total, uint256 accuracyPct) {
        correct = correctPredictions;
        total = totalPredictions;
        accuracyPct = total == 0 ? 0 : (correct * 10000) / total;
    }

    function getAgentPrediction(uint256 marketId) external view returns (AgentPrediction memory) {
        return agentPredictions[marketId];
    }
}
