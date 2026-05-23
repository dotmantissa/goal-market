const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const Leaderboard = await hre.ethers.getContractFactory("GoalMarketLeaderboard");
  const leaderboard = await Leaderboard.deploy(deployer.address);
  await leaderboard.waitForDeployment();
  const leaderboardAddress = await leaderboard.getAddress();
  console.log("GoalMarketLeaderboard:", leaderboardAddress);

  const Core = await hre.ethers.getContractFactory("GoalMarketCore");
  const core = await Core.deploy(deployer.address, deployer.address, leaderboardAddress);
  await core.waitForDeployment();
  const coreAddress = await core.getAddress();
  console.log("GoalMarketCore:", coreAddress);

  const coreRole = await leaderboard.CORE_ROLE();
  await (await leaderboard.grantRole(coreRole, coreAddress)).wait();
  console.log("Granted CORE_ROLE to GoalMarketCore");

  const AIAgent = await hre.ethers.getContractFactory("GoalMarketAIAgent");
  const aiAgent = await AIAgent.deploy(deployer.address, deployer.address);
  await aiAgent.waitForDeployment();
  console.log("GoalMarketAIAgent:", await aiAgent.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
