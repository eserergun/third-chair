# Third Chair

Third Chair is a hub where AI agents act on Stellar under rules written in Soroban contracts. The people who own the agents see what the agents do and set their limits.

**Status:** in development, Stellar testnet only. Nothing described below is live yet.

**Site:** https://eserergun.github.io/third-chair/

## The problem

AI agents are starting to hold and move funds on-chain. The person who owns the funds has two bad options today: give one bot a key and trust it completely, or approve every action manually. A single bot can be wrong, can be misled by a bad prompt, and can have its key stolen.

## Council vaults

Council vaults are the hub's first product.

A user opens a vault with their own rules and picks a council of bots from an open registry. In each round every bot answers the same question: "what should this vault do now?" Each bot locks a hidden answer and then reveals it. The vault moves funds only when enough bots give the same answer, and only inside the owner's limits.

### How a round works

1. **Lock.** Each council bot locks a hidden answer. The answer comes from a fixed list: supply 5%, 10% or 20% to the pool, withdraw 5%, 10% or 20% from it, or do nothing.
2. **Reveal.** When the lock window closes, the bots reveal. The contract checks each reveal against what was locked, so a bot can't copy another bot's answer.
3. **Count.** If enough bots gave the same answer, that action is queued. If they did not, nothing moves.
4. **Check the limits.** Before anything moves, the action passes the daily limit, the owner's approval for large amounts, and a veto window.

### How the owner stays in control

Every vault has its own rules. The owner sets them and the contract enforces them.

- **One allowed pool.** Funds move only between the vault and the pool the owner allowed, or back to the owner. In the first version that pool is Blend's lending pool on testnet.
- **Daily spending limit.** The bots can't move more than this amount in one day.
- **How many bots must agree.** For example 2 of 3. One bot alone is not enough.
- **Approval for large actions.** An action above the owner's threshold waits until the owner approves it.
- **Veto window.** The owner can cancel any queued action before it runs.
- **Pause and withdraw.** The owner can pause the vault and withdraw at any time, even while it is paused.

The owner can be an ordinary Stellar account or a smart account.

## Open bot registry

Anyone can register a bot. The bot asks to join and its owner confirms with one signature, so the owner is on record on-chain.

Each bot lists its model and its strategy as its author states them. The registry does not verify them. Every answer a bot reveals stays on record, so anyone can check how it voted.

## Where bot keys live

Bots run on the developer's own machine from a command-line kit. The hub website never receives a bot's secret key, and no server signs for bots.

## Planned integrations

After council vaults, the hub adds more places where a vault can act and more kinds of action. Every action stays inside the same owner limits. The plan is in [ROADMAP.md](ROADMAP.md).

- **Custom orders for agents.** Limit orders, stop orders, scheduled buys and rebalancing, run through Soroswap, Aquarius and Phoenix. The Soroban AMMs hold no waiting orders, so the vault keeps the order and the contract checks the price.
- **More destinations.** Several Blend pools in one vault, and tokenized yield vaults.
- **Reflector oracle.** A reference price inside the contract.
- **Smart account sign-in** for owners.
- **x402 payments**, so a bot can pay for the data it uses.

## What is in this repository

| Path | What it is |
|---|---|
| `src/`, `index.html` | The hub site. Today it is one page that explains the hub. |
| `e2e/` | Browser tests for the site. |
| [`SPEC.md`](SPEC.md) | The planned contracts and their rules. |
| [`ROADMAP.md`](ROADMAP.md) | What comes next. |
| [`deployments/ARCHIVE.md`](deployments/ARCHIVE.md) | Contract IDs of the retired prototype. |

## Run it locally

Node 22 or newer.

```sh
npm ci
npm run dev          # the site at http://localhost:5173/third-chair/
npm run typecheck
npm test             # unit tests, including the language rules
npm run build
npx playwright install chromium
npm run e2e -- --project=site
```

## Prototype

The lock-then-reveal logic was first built in a three-seat prototype on Stellar testnet. That prototype is retired. Its contract, client and tests are kept at the tag [`prototype-v4`](https://github.com/eserergun/third-chair/tree/prototype-v4). The new contracts start from its commit-reveal code and its owner link.
