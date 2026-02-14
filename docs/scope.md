# WojakDAO — Project Scope

**Version:** 1.2
**Date:** February 14, 2026
**Author:** Perma (Solo Founder) + Partner
**Status:** Active Development

---

## One-Line Summary

WojakDAO is a trustless, serverless voting system that gives OG WOJAK holders a provable on-chain voice — so no one can speak for the community without a community vote.

---

## Why This Exists

The OG WOJAK community experienced a hostile takeover attempt — a forced "migration" was run without consulting 19,000+ holders. Etherscan branding was hijacked, DEX Screener listings were manipulated, and CEXs were convinced to swap contracts — all without a single community vote. Market cap dropped from ~$29M to ~$2M.

14,000+ holders did NOT migrate. WojakDAO gives them a voice.

This DAO also serves as a **legal shield**: on-chain vote records provide proof of community consensus that can be presented to exchanges, Etherscan, regulators, and any future attackers.

---

## What It Is / What It Is NOT

| IT IS | IT IS NOT |
|-------|-----------|
| A vote system using existing WOJAK tokens | A treasury (zero ETH controlled) |
| A shield against vampire attacks & CTOs | A new token (no governance token) |
| A proposal + voting board for community decisions | Admin keys or leadership of any kind |
| Open-source boilerplate any meme coin can fork | A contract that moves or spends your tokens |
| A decentralized bulletin board with on-chain proof | Anything with real-world legal weight (it's a community voice) |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js + TypeScript |
| Styling | Tailwind CSS (green Wojak theme) |
| Wallet Connection | wagmi + RainbowKit |
| Blockchain | Ethereum Mainnet |
| Smart Contracts | Solidity + Hardhat |
| Contract Interaction | viem (via wagmi) |
| Deployment (frontend) | Vercel |
| Domain | wojakdao.com |
| Data | 100% on-chain (no backend, no database) |

---

## Build Strategy: Live Preview First

The site launches as a **fully interactive preview** with mock data BEFORE any smart contract is written. This serves two purposes:

1. **Community feedback loop** — holders go to the live site, click through every flow (propose, vote, view results), and give feedback directly instead of arguing over screenshots in Telegram.
2. **Iterate fast** — change UI without recompiling contracts. Once the community is happy with the flows and has voted on parameters, THEN we write and deploy the contract.

A **preview banner** at the top of every page makes it clear: "This is a live preview. All data is mock. Parameters are subject to community vote. Give us your feedback!"

---

## Core Mechanics

### Proposals
- To create a proposal, you must hold **$300 worth of WOJAK** in your connected wallet at the time of submission
- **Tokens never leave your wallet** — this is a balance check only, proving you have skin in the game
- The proposal text (title, description) is stored **on-chain** — the user pays gas to put it there
- Even if the text is less than 1KB, it goes on-chain. This is the permanent record.

### Voting
- To vote, you must hold **$100 worth of WOJAK** in your connected wallet at the time of voting
- **Tokens never leave your wallet** — balance check only
- Each vote includes a short on-chain message (e.g., "This is a vote for/against [issue]")
- The vote message is stored **on-chain** — the user pays gas
- **Voting power: Square root** of WOJAK balance (recommended, prevents whale domination)
  - 1,000 tokens = ~31 votes
  - 1,000,000 tokens = ~1,000 votes
  - 1,000,000,000 tokens = ~31,623 votes

### Quorum
- A minimum of **100 unique wallets** must vote for any proposal to be valid
- If fewer than 100 wallets vote, the proposal fails regardless of the vote split
- Non-voters are not counted. No deadlocks.

### Proposal Lifecycle
1. **Submit proposal** (title + description, must hold $300+ WOJAK, text stored on-chain, user pays gas)
2. **Voting period** (recommended 5 days)
3. **Result:** 100+ wallets voted? Majority wins. Under 100? Fails.

> **Note:** Proposal categories were removed for simplicity. Proposals are just a title and description.

---

## ⚠️ VALUES SUBJECT TO CHANGE

**The following parameters are RECOMMENDATIONS ONLY and will be finalized by community vote before the real smart contract is deployed:**

| # | Parameter | Current Recommendation |
|---|-----------|----------------------|
| 1 | Voting power model | Square root (anti-whale) |
| 2 | Minimum WOJAK to propose | $300 worth at time of proposal |
| 3 | Minimum WOJAK to vote | $100 worth at time of vote |
| 4 | Voting period | 5 days |
| 5 | Min wallets for quorum | 100 unique wallets |
| 6 | Supermajority for GOVERNANCE | 66% |

These values are hardcoded into the UI with mock data for now. The smart contract will be written AFTER the UI is complete and AFTER the community has voted on final parameters.

---

## Pages & Features

### 1. Dashboard Page (`/`)
- Live WOJAK price, market cap, holders count, liquidity
- Chart embed (DEX Screener or similar)
- OG contract stats (total TXs, pool age, LP lock status)
- Quick links to DAO and Support pages

### 2. DAO Page (`/dao`)
- **Preview banner** — "This is a live preview. Mock data. Parameters subject to community vote."
- **Hero banner** with DAO description + CTA
- **3 stat cards:** Total Proposals | Eligible Voters | Your Voting Power
- **Active Proposals** list with:
  - Title, description
  - Live Yes/No pie chart per proposal
  - Participation meter (wallets voted vs 100-wallet minimum)
  - Time remaining countdown
  - On-chain vote messages displayed
- **Past Proposals** section (completed votes with results)
- **Create Proposal** flow:
  - Connect wallet → balance check ($300+ WOJAK)
  - Enter title, description
  - Submit → text stored on-chain (user pays gas)
- **Vote** flow:
  - Connect wallet → balance check ($100+ WOJAK)
  - Read proposal → Cast Yes or No with on-chain message
  - Submit → vote + message stored on-chain (user pays gas)

### 3. Support Page (`/support`)
- Migration Report (why the DAO was created — context only)
- Side-by-side OG contract strengths
- Revoke Approvals guide (link to etherscan.io/tokenapprovalchecker)
- How to Vote tutorial
- FAQ
- Community links (@WojakToken on X)

### 4. Wojak Chatbot (global — appears on all pages)
- **Floating chat widget** in bottom-right corner with Wojak avatar
- Explains the entire DAO scope to visitors:
  - What WojakDAO is and why it exists
  - How proposals work (balance check, on-chain storage)
  - How voting works (balance check, square root power, quorum)
  - The legal shield concept
  - Current parameter recommendations
  - That everything is subject to community vote
- **Placeholder for now** — Wojak avatar + chat bubble UI scaffolded, actual bot logic built later by Perma
- The bot is a community onboarding tool — visitors should be able to understand the entire DAO without reading docs

---

## The Legal Shield

This is the strategic reason WojakDAO exists:

- **Without a DAO:** When attackers approach an exchange with a "migration," the exchange has no way to verify community consent. No governance, no vote, no proof. So they go along with it.
- **With a DAO:** Every decision has an on-chain vote record. Proposals and votes are stored permanently on Ethereum. If someone tries to swap contracts on an exchange, the community can point to a formal on-chain vote showing the community rejected it.

This isn't legally binding — but it creates a verifiable, permanent, public record of what the community actually decided. That's the weapon.

---

## Open-Source Boilerplate

The entire codebase (voting contract + Next.js frontend) will be open-source. Any meme coin community with a renounced contract can fork it and deploy their own DAO. WojakDAO is the first. The framework is for everyone. The goal is to give communities a way to establish a decentralized voice BEFORE a bad actor shows up.

---

## Design Rules

### No Emojis
- **Zero emojis anywhere in the project** — no emojis in code, components, text content, or UI
- Use **lucide-react icons** or SVG icons for all visual indicators
- This applies globally: preview banner, buttons, labels, messages, everything

### Color Scheme (from logo)
- **Primary Green:** bright green (Wojak character)
- **Accent Green:** lime green (arrows/glow)
- **Background:** Dark (#0a0a0a or #111) with green accents
- **Cards:** Dark glass/frosted panels
- **Text:** White primary, green accents
- **Buttons:** Green gradient, matching logo glow

### Layout Reference
- Based on Moralis DAO template screenshot (3-card stat layout, hero banner, bottom action section)
- Phase 1: Clean functional layout with basic styling
- Phase 5: Full Wojak branding pass

---

## Build Order

1. **UI first** — full frontend with mock data, fully interactive preview
2. **Deploy preview to Vercel** — community can visit, click through, give feedback
3. **Iterate on UI** based on community feedback
4. **Community votes on parameters** (thresholds, voting model, periods)
5. **Smart contract** — written after UI is locked and parameters are finalized
6. **Integration** — wire frontend to live contract
7. **Mainnet deployment**

---

## Key Reference

| Item | Value |
|------|-------|
| OG WOJAK Contract | 0x5026F006B85729a8b14553FAE6af249aD16c9aaB |
| Burn Address | 0x000000000000000000000000000000000000dEaD |
| WojakDAO Contract | TBD (after UI + community vote) |
| OG Uniswap Pool | Created April 17, 2023 |
| OG X/Twitter | @WojakToken |
| DAO Domain | wojakdao.com |

---

## Out of Scope

- Treasury management (this DAO holds zero funds)
- Governance token (uses existing WOJAK token)
- Backend server / database
- Mobile app
- Token swaps or DEX integration
- Delegation (vote with someone else's power)
- Any reference to or interaction with competing tokens
