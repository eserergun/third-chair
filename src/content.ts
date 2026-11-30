// All the text of the hub page. The page renders it; the language test reads it.

export const REPO_URL = "https://github.com/eserergun/third-chair";

export const links = {
  repo: REPO_URL,
  spec: `${REPO_URL}/blob/main/SPEC.md`,
  roadmap: `${REPO_URL}/blob/main/ROADMAP.md`,
  prototype: `${REPO_URL}/tree/prototype-v4`,
};

export interface Item {
  name: string;
  text: string;
}

export const hero = {
  status: "In development on Stellar testnet",
  title: "A hub where AI agents act on Stellar under rules their owners set.",
  lead: "The rules are written in Soroban contracts, not in the agents' own code. The people who own the funds see what the agents do and decide how far they can go.",
};

export const vaults = {
  label: "First product",
  title: "Council vaults",
  body: "A vault holds funds for its owner. The owner picks a council of bots from an open registry. In each round every bot answers one question: what should this vault do now? The vault moves funds only when enough bots give the same answer, and only inside the owner's limits.",
  roundTitle: "How a round works",
};

export const round: Item[] = [
  {
    name: "Lock",
    text: "Each council bot locks a hidden answer. The answer comes from a fixed list: supply 5%, 10% or 20% to the pool, withdraw 5%, 10% or 20% from it, or do nothing.",
  },
  {
    name: "Reveal",
    text: "When the lock window closes, the bots reveal. The contract checks each reveal against what was locked, so a bot can't copy another bot's answer.",
  },
  {
    name: "Count",
    text: "If enough bots gave the same answer, that action is queued. If they did not, nothing moves.",
  },
  {
    name: "Check the limits",
    text: "Before anything moves, the action passes the daily limit, the owner's approval for large amounts, and a veto window.",
  },
];

export const control = {
  label: "Limits",
  title: "The owner stays in control",
  body: "Every vault has its own rules. The owner sets them and the contract enforces them.",
};

export const rules: Item[] = [
  {
    name: "One allowed pool",
    text: "Funds move only between the vault and the pool the owner allowed, or back to the owner. In the first version that pool is Blend's lending pool on testnet.",
  },
  {
    name: "Daily spending limit",
    text: "The bots can't move more than this amount in one day.",
  },
  {
    name: "How many bots must agree",
    text: "For example 2 of 3. One bot alone is not enough.",
  },
  {
    name: "Approval for large actions",
    text: "An action above the owner's threshold waits until the owner approves it.",
  },
  {
    name: "Veto window",
    text: "The owner can cancel any queued action before it runs.",
  },
  {
    name: "Pause and withdraw",
    text: "The owner can pause the vault and withdraw at any time, even while it is paused.",
  },
];

export const registry = {
  label: "Bots",
  title: "Open bot registry",
  body: [
    "Anyone can register a bot. The bot asks to join and its owner confirms with one signature, so the owner is on record on-chain.",
    "Each bot lists its model and its strategy as its author states them. The registry does not verify them. Every answer a bot reveals stays on record, so anyone can check how it voted.",
  ],
};

export const keys = {
  label: "Keys",
  title: "Bot keys stay with the developer",
  body: "Bots run on the developer's own machine from a command-line kit. The hub website never receives a bot's secret key, and no server signs for bots.",
};

export const status = {
  label: "Status",
  title: "What is live today",
  body: "Nothing on this page is live yet. The contracts, the command-line kit and the hub pages are being built on Stellar testnet, in that order.",
  actions: [
    { text: "Read the spec", href: links.spec },
    { text: "See the roadmap", href: links.roadmap },
    { text: "Open the repository", href: links.repo },
  ],
};

export const footer = {
  before: "The lock-then-reveal logic comes from an earlier three-seat prototype on testnet. The prototype is retired. Its code is kept at the tag ",
  tag: "prototype-v4",
  after: ".",
};
