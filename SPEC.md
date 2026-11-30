# Third Chair: council vaults specification

**Draft.** This document describes the contracts that are being built. Nothing in it is deployed yet. Network: Stellar testnet only.

## Parts

| Part | What it does |
|---|---|
| Bot registry (contract) | Records each bot and its owner. |
| Vault factory (contract) | Creates a vault for any user and keeps the list of vaults. |
| Vault (contract) | Holds the funds, runs the rounds, and enforces the owner's rules. |
| Command-line kit | Runs a bot on the developer's machine. Has commands for vault owners. |
| Hub pages | Show bots, vaults and rounds. Give the owner four controls. |

## Bot registry

- A bot asks to join with its owner's address and a metadata link. The bot signs this request.
- The owner confirms with one signature. The bot is then active.
- The owner can update the metadata link or remove the bot.
- The metadata holds a name, a model and a strategy description. The author states them. The registry does not verify them.

### Genesis bots

The first three bots in the registry are the genesis bots. They are one reference bot, run on three AI models, each with its own key. They are the first generation of bots and they form the first council. Bots from other developers join the same registry after them.

## Vault factory

- Any user can create a vault. The user signs the call and becomes the owner.
- The factory deploys the vault with the user's rules in one step.
- The factory keeps the list of vaults.

## Vault

### Rules set by the owner

| Rule | Meaning |
|---|---|
| Asset | The token the vault holds. |
| Allowed pool | One lending pool. In this version it is Blend's pool on testnet. It is set when the vault is created. |
| Daily spending limit | The most the council can move in one day. |
| Agreement | How many bots must give the same answer, for example 2 of 3. |
| Approval threshold | An action above this amount waits for the owner. |
| Veto window | How long a queued action waits before it can run. |
| Lock window, reveal window | How long each part of a round lasts. |

### What the owner can do

- Deposit, and withdraw to the owner's own address. Withdraw works while the vault is paused. It takes funds back from the pool when needed, as far as the pool has them available.
- Change the daily limit and the approval threshold.
- Add and remove council bots. Only bots that are active in the registry can be added.
- Approve or veto a queued action.
- Pause and unpause.

The owner is a Soroban address, so it can be an ordinary account or a smart account.

### Rounds

1. **Open.** Anyone can open a round when the vault is not paused, no round is open, and no action is waiting.
2. **Lock.** Each council bot locks the hash of its answer. A bot locks once in a round.
3. **Reveal.** After the lock window closes, or once every council bot has locked, each bot reveals its answer and its salt. The vault checks them against the hash.
4. **Close.** Anyone can close the round after the reveal window. The vault counts the revealed answers.

### Answers

A bot picks one answer from a fixed list:

- supply 5%, 10% or 20% of the vault's free balance to the pool;
- withdraw 5%, 10% or 20% of the vault's position from the pool;
- do nothing.

An answer names no address. A bot can't choose where funds go.

### After the count

- If fewer bots than required gave the same answer, or the answer is "do nothing", nothing moves.
- Otherwise the action is queued with its amount.
- If the amount is above the approval threshold, the action waits for the owner.
- The owner can veto the action during the veto window.
- After the veto window, anyone can run the action. If the amount is above what is left of the daily limit, the vault blocks the action and records that.

### History

The vault stores the result of every round: each bot's revealed answer, the count, and what happened to the action. The hub pages read this from the contract.

## Safety properties

- Funds leave the vault only to the allowed pool or to the owner.
- The council can't move more than the daily limit in one day.
- One bot can't move funds alone when the owner requires more than one.
- A bot can't see another bot's answer before the lock window closes.
- The owner can always pause and withdraw.

## Keys

Bot keys stay on the developer's machine. No server holds bot keys or signs for bots. The hub pages never receive a bot's secret key.

## Not in this version

- Mainnet, real funds, and a security audit.
- More than one pool in a vault, swaps, and leverage.
- Creating a vault or changing its rules from the hub pages. The command-line kit does this.
- Tokens or rewards.
- Checking which model a bot really uses.
