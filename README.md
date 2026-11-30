# KRAIN Testnet Contract

A minimal Solidity smart-contract project for practicing deployment on **KRAIN Testnet**.

## Network settings

| Setting | Value |
|---|---|
| Network | KRAIN Testnet |
| RPC URL | https://testnet-rpc.krain.ai |
| Chain ID | 412346 |
| Currency | ETH (test gas only; no monetary value) |
| Explorer | https://testnet-explorer.krain.ai |

Official testnet guide: https://app.krain.ai/testnet

## Included contract

`contracts/KrainHello.sol` is a small learning contract. It stores a message and allows anyone to update it.

- `message()`: read the current message.
- `setMessage(string)`: update the message.
- `deployer()`: read the wallet that deployed it.
- `updateCount()`: read how many updates have been made.

This is an independent sample contract, not an official KRAIN protocol contract or token.

## Deploy using Remix (recommended for MetaMask)

1. Open https://remix.ethereum.org (desktop browser mode is preferable).
2. Create a file named `KrainHello.sol` in the file explorer.
3. Copy the complete source from [contracts/KrainHello.sol](contracts/KrainHello.sol).
4. Open **Solidity Compiler**, select compiler version **0.8.24**, then click **Compile KrainHello.sol**.
5. Open **Deploy & Run Transactions**.
6. Set **Environment** to **Injected Provider - MetaMask**.
7. In MetaMask, select **KRAIN Testnet** (Chain ID **412346**) and connect.
8. Select contract **KrainHello**. In the constructor field, enter:
   `Hello KRAIN Testnet!`
9. Click **Deploy**. Check the network and gas fee in MetaMask, then approve the transaction.
10. After Remix reports deployment success, copy the contract address and deployment transaction hash.
11. Open https://testnet-explorer.krain.ai and search the transaction hash or contract address.

## Deploy using Hardhat (computer / Node.js)

Requirements: Node.js 18+ and a test wallet funded with KRAIN test ETH.

```bash
git clone https://github.com/bridgehell/krain-testnet-contract.git
cd krain-testnet-contract
npm install
cp .env.example .env
```

Edit `.env` locally and set `PRIVATE_KEY` to a dedicated test wallet key. Never paste the key into chat or commit the `.env` file.

```bash
npm run compile
npm run deploy:krain
```

The deployment script checks chain ID 412346 before sending a deployment transaction. It prints the contract address and transaction hash after confirmation.

## Security

- Never share a private key or recovery phrase with anyone, including support staff or ChatGPT.
- Never commit a real `.env` file. It is excluded by `.gitignore`.
- Use only a test wallet and valueless test ETH.
- A GitHub commit is not a blockchain deployment. Deployment is complete only after the wallet signs the transaction and the KRAIN explorer shows the contract creation transaction.

## Testnet scope

KRAIN's Phase 1 guide describes a general EVM test chain and states that KRAIN protocol contracts are not deployed yet. This repository is for the independent sample-contract exercise only.
