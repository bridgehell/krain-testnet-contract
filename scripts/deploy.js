const hre = require("hardhat");

async function main() {
  const network = await hre.ethers.provider.getNetwork();
  const expectedChainId = 412346n;

  if (network.chainId !== expectedChainId) {
    throw new Error(
      `Wrong network. Expected KRAIN Testnet chain ID ${expectedChainId}, got ${network.chainId}`
    );
  }

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying from:", deployer.address);
  console.log("Network chain ID:", network.chainId.toString());

  const KrainHello = await hre.ethers.getContractFactory("KrainHello");
  const contract = await KrainHello.deploy("Hello KRAIN Testnet!");
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const tx = contract.deploymentTransaction();

  console.log("KrainHello deployed to:", address);
  if (tx) console.log("Deployment transaction:", tx.hash);
  console.log("Explorer:", `https://testnet-explorer.krain.ai/address/${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
