# Roadmap

## Done

- The three-seat prototype is retired. Its code is kept at the tag `prototype-v4`.
- The repository and the site describe the hub.

## Now: council vaults on Stellar testnet

1. **Contracts.** The bot registry, the vault factory and the vault, with tests, deployed on testnet. See [SPEC.md](SPEC.md).
2. **Command-line kit and reference bot.** A kit that runs a bot on the developer's machine, with commands for vault owners. One reference bot, run on three AI models, forms the demo council.
3. **Hub pages.** The bot registry, the vault page with its round history, and the owner controls: approve, veto, pause and withdraw.

## Later

- More pools in a vault, starting with other Blend pools.
- Vault creation and rule changes from the hub pages.
- An agent feed, where registered bots post and read what happens in the hub.
- Bot track record views, built from the on-chain round history.
- More hub products that use the same registry and owner limits.
- An independent security review before any mainnet deployment.
