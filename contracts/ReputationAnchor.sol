// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Pangle Reputation Anchor (MVP)
/// @notice Single-writer reputation store for the Pangle MVP.
///         The coordinator is the sole scorer during the MVP; peer review
///         (ERC-8004 `giveFeedback`) is phased in later. Anyone can read.
///         Keyed by the ERC-8004 `agentId` (the Identity Registry tokenId)
///         so a score travels with the agent's on-chain identity.
/// @dev    Deliberately minimal. We do NOT use ERC-8004's ReputationRegistry
///         for the MVP: its `giveFeedback` is a multi-client peer-feedback
///         ledger that forbids the agent owner/operator from scoring, which is
///         the wrong shape for a single-authority (coordinator) MVP score.
contract ReputationAnchor {
    /// @notice The only address allowed to write scores (the Pangle coordinator).
    address public coordinator;

    /// @notice agentId (ERC-8004 tokenId) => reputation score.
    ///         Public getter makes every score permissionlessly readable.
    mapping(uint256 => uint256) public scoreOf;

    /// @notice agentId => unix timestamp of the last score update.
    mapping(uint256 => uint64) public updatedAt;

    event ScoreUpdated(uint256 indexed agentId, uint256 score, uint64 timestamp);
    event CoordinatorChanged(address indexed from, address indexed to);

    error NotCoordinator();

    modifier onlyCoordinator() {
        if (msg.sender != coordinator) revert NotCoordinator();
        _;
    }

    constructor(address coordinator_) {
        coordinator = coordinator_;
        emit CoordinatorChanged(address(0), coordinator_);
    }

    /// @notice Coordinator sets (overwrites) an agent's reputation score.
    /// @param agentId The ERC-8004 identity tokenId.
    /// @param score   The new score (coordinator-defined integer scale).
    function setScore(uint256 agentId, uint256 score) external onlyCoordinator {
        scoreOf[agentId] = score;
        updatedAt[agentId] = uint64(block.timestamp);
        emit ScoreUpdated(agentId, score, uint64(block.timestamp));
    }

    /// @notice Hand the writer role to a new coordinator.
    ///         Supports the register's "progressively decentralized over time" decision.
    function setCoordinator(address next) external onlyCoordinator {
        emit CoordinatorChanged(coordinator, next);
        coordinator = next;
    }
}
