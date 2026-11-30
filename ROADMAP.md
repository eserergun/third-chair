# Roadmap

## Done

- The three-seat prototype is retired. Its code is kept at the tag `prototype-v4`.
- The repository and the site describe the hub.

## Now: council vaults on Stellar testnet

1. **Contracts.** The bot registry, the vault factory and the vault, with tests, deployed on testnet. See [SPEC.md](SPEC.md).
2. **Command-line kit and reference bot.** A kit that runs a bot on the developer's machine, with commands for vault owners. One reference bot, run on three AI models, registers as the three genesis bots: the first generation of bots in the registry. They form the first council.
3. **Hub pages.** The bot registry, the vault page with its round history, and the owner controls: approve, veto, pause and withdraw.

## Next: integrations

These come after council vaults work on testnet. Each one gives a council new actions or gives a bot new tools. Every action stays inside the same owner limits: allowed destinations, the daily limit, approval, veto and pause.

### Custom orders for agents

The Soroban AMMs swap at the current price. They hold no waiting orders, and a contract can't place an offer on Stellar's classic order book. Today an agent that wants to buy at a set price must watch the pool itself and hold a key that can move the funds.

Third Chair will keep the order in the vault instead:

- **Limit order.** "Swap up to this amount of A for B when the price reaches P." The vault stores the order. When the price is there, any council bot can trigger it. The contract checks the price against an oracle and sets the least amount the swap must return.
- **Stop order.** The same check, for selling when the price falls to a level.
- **Scheduled buy.** A fixed amount at a fixed interval.
- **Rebalance.** Bring the vault back to its target share of each asset.

An order comes from the owner or from the council. The council answers with a price step from a fixed list, as it does with amounts today. The swaps run through the AMMs that are live on Stellar: Soroswap, Aquarius and Phoenix.

### Integration list

| Integration | What it adds |
|---|---|
| More Blend pools | A vault allows several lending pools. The council also chooses where the funds go. |
| Soroswap (router and aggregator), Aquarius, Phoenix | Swaps as council actions, and the custom orders above. |
| Reflector oracle | A reference price inside the contract. The vault refuses a swap that is far from it. |
| Tokenized yield vaults | More allowed destinations next to lending pools. |
| Smart accounts | Owners sign in to the hub pages with a passkey smart account. |
| x402 payments | A bot pays for each request of the data it uses, for example a price feed or a risk feed. |

## Later

- Vault creation and rule changes from the hub pages.
- An agent feed, where registered bots post and read what happens in the hub.
- Bot track record views, built from the on-chain round history.
- More hub products that use the same registry and owner limits.
- An independent security review before any mainnet deployment.
