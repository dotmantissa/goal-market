const { expect } = require("chai");
const { ethers, network } = require("hardhat");

async function deployFixture() {
  const [admin, oracle, agent, alice, bob, carol] = await ethers.getSigners();

  const Leaderboard = await ethers.getContractFactory("GoalMarketLeaderboard");
  const leaderboard = await Leaderboard.deploy(admin.address);
  await leaderboard.waitForDeployment();

  const Core = await ethers.getContractFactory("GoalMarketCore");
  const core = await Core.deploy(admin.address, oracle.address, await leaderboard.getAddress());
  await core.waitForDeployment();

  const AIAgent = await ethers.getContractFactory("GoalMarketAIAgent");
  const aiAgent = await AIAgent.deploy(admin.address, agent.address);
  await aiAgent.waitForDeployment();

  await (await leaderboard.grantRole(await leaderboard.CORE_ROLE(), await core.getAddress())).wait();

  return { admin, oracle, agent, alice, bob, carol, leaderboard, core, aiAgent };
}

async function createOpenMarket(core, oracle, kickoffInSeconds = 3600) {
  const now = await timeNow();
  await core.connect(oracle).createMarket("QF1_ARG_FRA", "Argentina", "France", now + kickoffInSeconds);
}

async function timeNow() {
  const block = await ethers.provider.getBlock("latest");
  return block.timestamp;
}

describe("GoalMarketCore", function () {
  it("places predictions and updates odds", async function () {
    const { core, oracle, alice, bob, carol } = await deployFixture();
    await createOpenMarket(core, oracle);

    await core.connect(alice).placePrediction(0, 1, { value: ethers.parseEther("6") });
    await core.connect(bob).placePrediction(0, 2, { value: ethers.parseEther("2") });
    await core.connect(carol).placePrediction(0, 3, { value: ethers.parseEther("2") });

    const odds = await core.getMarketOdds(0);
    expect(odds[0]).to.equal(1616n);
    expect(odds[1]).to.equal(4850n);
    expect(odds[2]).to.equal(4850n);
  });

  it("enforces access control", async function () {
    const { core, alice } = await deployFixture();
    await expect(
      core.connect(alice).createMarket("M1", "A", "B", (await timeNow()) + 3600)
    ).to.be.reverted;
  });

  it("pays winnings with fee deduction", async function () {
    const { core, oracle, alice, bob } = await deployFixture();
    await createOpenMarket(core, oracle);

    await core.connect(alice).placePrediction(0, 1, { value: ethers.parseEther("1") });
    await core.connect(bob).placePrediction(0, 1, { value: ethers.parseEther("1") });
    await network.provider.send("evm_increaseTime", [4000]);
    await network.provider.send("evm_mine");
    await core.lockMarket(0);
    await core.connect(oracle).settleMarket(0, 1);

    const before = await ethers.provider.getBalance(alice.address);
    const tx = await core.connect(alice).claimWinnings(0);
    const receipt = await tx.wait();
    const gas = receipt.gasUsed * receipt.gasPrice;
    const after = await ethers.provider.getBalance(alice.address);

    expect(after + gas - before).to.equal(ethers.parseEther("0.97"));
  });

  it("updates leaderboard streak logic on settlement", async function () {
    const { core, oracle, leaderboard, alice, bob } = await deployFixture();
    await createOpenMarket(core, oracle);
    await core.connect(alice).placePrediction(0, 1, { value: ethers.parseEther("1") });
    await core.connect(bob).placePrediction(0, 3, { value: ethers.parseEther("1") });

    await network.provider.send("evm_increaseTime", [4000]);
    await network.provider.send("evm_mine");
    await core.lockMarket(0);
    await core.connect(oracle).settleMarket(0, 1);

    const aliceStats = await leaderboard.userStats(alice.address);
    const bobStats = await leaderboard.userStats(bob.address);
    expect(aliceStats.correctPredictions).to.equal(1n);
    expect(aliceStats.streakCurrent).to.equal(1n);
    expect(bobStats.correctPredictions).to.equal(0n);
    expect(bobStats.streakCurrent).to.equal(0n);
  });

  it("tracks streak resets across multiple settled markets", async function () {
    const { core, oracle, leaderboard, alice } = await deployFixture();

    await createOpenMarket(core, oracle, 3600);
    await core.connect(alice).placePrediction(0, 1, { value: ethers.parseEther("1") });
    await network.provider.send("evm_increaseTime", [4000]);
    await network.provider.send("evm_mine");
    await core.lockMarket(0);
    await core.connect(oracle).settleMarket(0, 1);

    await createOpenMarket(core, oracle, 3600);
    await core.connect(alice).placePrediction(1, 3, { value: ethers.parseEther("1") });
    await network.provider.send("evm_increaseTime", [4000]);
    await network.provider.send("evm_mine");
    await core.lockMarket(1);
    await core.connect(oracle).settleMarket(1, 1);

    const stats = await leaderboard.userStats(alice.address);
    expect(stats.streakCurrent).to.equal(0n);
    expect(stats.streakBest).to.equal(1n);
    expect(stats.totalPredictions).to.equal(2n);
  });
});
