require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const accounts = process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [];

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: { enabled: true, runs: 200 }
    }
  },
  networks: {
    krain: {
      url: process.env.KRAIN_RPC_URL || "https://testnet-rpc.krain.ai",
      chainId: 412346,
      accounts
    }
  }
};
