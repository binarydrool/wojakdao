# WojakDAO — TODO

**Last Updated:** February 14, 2026

> **Build order: UI first (mock data, fully interactive) → Deploy preview → Community feedback → Smart contract → Integration**
> **All parameter values are recommendations and subject to community vote before final contract.**

---

## Phase 1: Project Setup & Frontend Shell
> Goal: Scaffolded Next.js app with wallet connect, 3-page routing, preview banner, chatbot placeholder.

- [ ] 1.1 — Initialize Next.js + TypeScript + Tailwind project
- [ ] 1.2 — Install dependencies: wagmi, viem, @rainbow-me/rainbowkit, @tanstack/react-query
- [ ] 1.3 — Configure wagmi + RainbowKit for Ethereum Mainnet wallet connection
- [ ] 1.4 — Create app layout with navbar (Logo, Dashboard, DAO, Support, Connect Wallet)
- [ ] 1.5 — Add **preview banner** to layout — persistent top banner: "🚧 Live Preview — Mock data. Parameters subject to community vote. Share your feedback!"
- [ ] 1.6 — Create Dashboard page (`/`) with placeholder content
- [ ] 1.7 — Create DAO page (`/dao`) with placeholder content
- [ ] 1.8 — Create Support page (`/support`) with placeholder content
- [ ] 1.9 — **Wojak Chatbot placeholder** — floating button bottom-right, Wojak avatar, opens empty chat panel. Actual bot logic built later by Perma.
- [ ] 1.10 — Add Wojak logo to public assets
- [ ] 1.11 — Basic responsive layout

---

## Phase 2: DAO Page — Full UI with Mock Data
> Goal: Complete DAO interface using hardcoded mock data. Fully interactive. No contract calls.

- [x] 2.1 — Create mock data file (`src/lib/mockData.ts`) with sample proposals, votes, stats
- [x] 2.2 — Hero banner section with DAO description
- [x] 2.3 — 3 stat cards: Total Proposals | Eligible Voters | Your Voting Power
- [x] 2.4 — Active Proposals list component:
  - [x] Proposal card with title, category tag, description
  - [x] Yes/No pie chart per proposal
  - [x] Participation meter (wallets voted vs 100 minimum)
  - [x] Time remaining countdown
- [x] 2.5 — Past Proposals section (completed votes with final results)
- [x] 2.6 — Create Proposal modal/form:
  - [x] Category selector (BRANDING, EXCHANGE, COMMUNITY, GOVERNANCE)
  - [x] Title + description inputs
  - [x] Balance check message ("You need $300 worth of WOJAK to propose")
  - [x] Submit button (mock — shows success state, no real tx)
- [x] 2.7 — Vote modal/form:
  - [x] Display proposal details
  - [x] Yes / No buttons
  - [x] Optional vote message input
  - [x] Balance check message ("You need $100 worth of WOJAK to vote")
  - [x] Submit button (mock — shows success state, no real tx)
- [x] 2.8 — On-chain vote messages display (mock messages shown under each proposal)
- [x] 2.9 — Rules/info section on DAO page explaining: thresholds, square root voting, quorum, categories, lifecycle

---

## Phase 3: Dashboard Page — Full UI
> Goal: Complete dashboard showing WOJAK stats.

- [x] 3.1 — Live WOJAK price display (DEX Screener API or mock)
- [x] 3.2 — Market cap, holders count, liquidity cards
- [x] 3.3 — Price chart embed (DEX Screener iframe or similar)
- [x] 3.4 — OG contract stats (total TXs, pool age, LP lock info)
- [x] 3.5 — Quick links to DAO and Support pages

---

## Phase 4: Support Page — Full Content
> Goal: Education and resources for the OG community.

- [x] 4.1 — Migration context section (why the DAO was created — no competing token references)
- [x] 4.2 — OG contract strengths table (renounced, LP locked, clean code, 19K+ holders)
- [x] 4.3 — Revoke Approvals guide with etherscan link
- [x] 4.4 — How to Vote tutorial (step by step with screenshots)
- [x] 4.5 — FAQ section
- [x] 4.6 — Community links (@WojakToken on X, Discord, etc.)

---

## Phase 5: Wojak Branding & Polish
> Goal: Full visual identity pass — green theme, animations, production-ready.

- [x] 5.1 — Light/dark mode theme system (next-themes, ThemeProvider, ThemeToggle)
- [x] 5.2 — Green color scheme globally (replaced cyan/teal with Wojak green)
- [x] 5.3 — Custom card styles (white/shadow light, zinc-900/border dark)
- [x] 5.4 — Button styles (green-500 solid, white on gradient)
- [x] 5.5 — Wojak logo in hero + favicon (Wojak_white.png)
- [x] 5.6 — Hero section with green-to-emerald gradient banner (rounded-xl)
- [x] 5.7 — Glassmorphism navbar (backdrop-blur, sticky)
- [x] 5.8 — Curved gradient CTA section on DAO page (clip-path)
- [x] 5.9 — Modal backdrop blur for all modals
- [x] 5.10 — Chatbot restyled with gradient header
- [x] 5.15 — Favicon fix (copied to /favicon.png, removed app/favicon.ico override)
- [x] 5.16 — Footer social links: Telegram, X, Etherscan icon-only links with hover green
- [x] 5.17 — RainbowKit green accent theme (accentColor #22c55e, light/dark aware)
- [x] 5.18 — Spinning 3D coin hero animation (CSS perspective, Y-axis rotation, front/back faces, gold edge)
- [x] 5.19 — Full chatbot build: 13 Q&A pairs, keyword matching, suggested question pills, chat bubbles, free text input
- [x] 5.20 — Live data API layer (src/lib/api.ts): DexScreener + Etherscan + CoinGecko for price, market cap, liquidity, holders, transactions
- [x] 5.21 — useWojakData hook (src/hooks/useWojakData.ts): fetches all data on mount, 60s auto-refresh, loading/error states
- [x] 5.22 — Wired live data into Dashboard (PriceDisplay, DashboardStats, PriceChart), DAO (StatCards eligible voters), Support (ContractStrengths)
- [x] 5.23 — Price display USD/ETH alternating animation (9s interval, fade+slide transition)
- [x] 5.24 — 24h change consistent across PriceDisplay and PriceChart (both from same API data source)
- [x] 5.25 — Spinning coin fix: Wojak_black.png as back face, gold coin edge (#D4AF37) with CSS pseudo-elements
- [x] 5.26 — Fork page (/fork): 6-step guide to clone WojakDAO, code blocks with copy buttons, GitHub links
- [x] 5.27 — Fork tab added to Navbar (after Support)
- [x] 5.28 — Footer: added GitHub icon link (inline SVG), 4 social icons (Telegram, X, Etherscan, GitHub)
- [x] 5.29 — Spinning coin complete rewrite: images ARE the coin faces (no colored circles), Wojak_white.png front, Wojak_black.png back, gold edge (#D4AF37), 140px, 5s spin
- [x] 5.30 — Quorum card watermark: Wojak_white.png semi-transparent (opacity-10 light, opacity-20 dark) in bottom-right of 100 Wallet Quorum card
- [x] 5.31 — Proposal countdown real-time fix: always shows "Xd Xh Xm Xs remaining", ticks every second, shows "Voting ended" at zero
- [x] 5.32 — Removed spinning coin entirely, replaced with static Wojak_black.png logo (112px) in DAO hero
- [x] 5.33 — Added Ethereum diamond SVG (green, 20px) to left of "WojakDAO" in navbar
- [x] 5.34 — Footer Etherscan icon: replaced generic Search icon with proper "E" in circle SVG (Etherscan logo)
- [x] 5.35 — Vote modal interactive Yes/No: clicking Vote Yes/No increments counts by voting power (1414), updates bar/percentages in real-time, shows "Connect Wallet to Confirm" after selection
- [x] 5.36 — Fork page: replaced GitFork icon with Wojak_black.png (~96px), nav text "Fork" changed to "Fork WojakDAO"
- [x] 5.37 — Live API overhaul: added GeckoTerminal, CoinGecko (USD+ETH price, 24h change), ethplorer (real holders ~22,601, real total transfers ~126,206), DexScreener (liquidity). 4-source parallel fetch with fallback priority. 10s timeout per source.
- [x] 5.38 — useWojakData hook: lastUpdated timestamp, fallback to last known good data if all APIs fail, "Updated X min ago" indicator on dashboard
- [x] 5.39 — DashboardStats: total transactions now shows all-time count from ethplorer (not 24h), proper formatting
- [x] 5.40 — Support page ContractStrengths: total transactions shows all-time count, no hardcoded numbers
- [x] 5.41 — Removed Wojak watermark from 100 Wallet Quorum card in RulesSection
- [x] 5.42 — 24h change consistent: same value from API used in PriceDisplay badge and PriceChart badge (both from useWojakData.change24h)
- [x] 5.43 — Server-side API route /api/token: fetches GeckoTerminal, CoinGecko, Ethplorer, DexScreener server-side (no CORS). Returns combined JSON.
- [x] 5.44 — Server-side API route /api/chart: fetches GeckoTerminal OHLCV data server-side, accepts ?days= param, returns real close prices + timestamps
- [x] 5.45 — Updated src/lib/api.ts to call /api/token and /api/chart instead of external APIs directly (eliminates all CORS errors)
- [x] 5.46 — Real price chart: PriceChart fetches OHLCV data from /api/chart, displays real WOJAK historical prices for 7D/30D/90D/1Y with loading spinner
- [x] 5.47 — ETH diamond SVG icon next to ETH price in PriceDisplay (black in light mode, white in dark mode, only shows when ETH price is displayed)
- [x] 5.48 — DAO hero: Wojak_white.png as static logo (~110px), replaced Wojak_black.png
- [x] 5.49 — Footer: removed "WojakDAO" text, just 4 social icons centered (Telegram, X, Etherscan, GitHub)
- [x] 5.50 — ETH diamond SVG solid fill: removed opacity attributes from all polygons, now solid black (light) / solid white (dark)
- [x] 5.51 — Removed 24h percentage badge from under the price number in PriceDisplay (already shown in PriceChart)
- [x] 5.52 — Removed "(USD)" and "(ETH)" from price label — now always says "WOJAK PRICE"
- [x] 5.53 — Footer Etherscan icon: now loads real etherscan-1.svg via img tag with CSS filter (grayscale default, green hover)
- [x] 5.54 — Chatbot: Wojak avatar in response messages flipped horizontally (scaleX(-1)) so he faces his own text; header avatar stays normal
- [x] 5.55 — Fork page: title br after "Fork WojakDAO", subtitle br after first sentence, removed max-w constraint
- [x] 5.11 — Mobile responsive polish (navbar compact wallet/text, preview banner short text, fork page smaller fonts/padding, all sections px-4 sm:px-6, price display text-2xl sm:text-5xl, PriceChart flex-wrap, body overflow-x hidden, modals already full-width)
- [x] 5.56 — Navbar mobile tweak: restored "WojakDAO" text on mobile (text-sm md:text-xl), restored full "Fork WojakDAO" link text, kept compact wallet icon
- [x] 5.57 — Navbar spacing & polish: desktop gap-10 between links, md:px-8 md:py-4, logo md:text-xl md:gap-2.5, ETH logo md:h-6 md:w-6, actions gap-4 on desktop, active page link green text + green underline via usePathname, non-active gray-600/zinc-400 with green hover, mobile wallet button rounded-full with shadow-sm, links data-driven array
- [x] 5.58 — Nav active link: changed from underline to bold green text (font-semibold text-green-500), removed underline span entirely
- [x] 5.59 — Fork page logo: Wojak_black.png at 110px, same positioning classes as DAO hero (mx-auto mb-6 drop-shadow-lg)
- [x] 5.60 — Fork page hero padding: matched DAO hero exactly (py-8 sm:py-12), logo sits at same vertical position on both pages
- [x] 5.61 — Hero logo subtlePulse animation: CSS @keyframes subtlePulse (scale 0.95->1, opacity 0.85->1, 250ms ease-out) in globals.css, applied to logo img on both DAO hero and Fork hero. Tiny breathe-in effect on page load.
- [ ] 5.12 — Loading states and error handling
- [ ] 5.13 — SEO meta tags + Open Graph
- [ ] 5.14 — Deploy preview to Vercel

---

## Phase 6: Smart Contract (AFTER UI + community vote on parameters)
> Goal: Write, test, deploy. All parameters finalized by community before writing code.

- [ ] 6.1 — Initialize Hardhat project
- [ ] 6.2 — Write WojakDAO.sol:
  - [ ] Proposal struct (on-chain: title, description, category, votes, timestamps)
  - [ ] Vote struct (on-chain: voter address, support yes/no, message text)
  - [ ] Balance threshold checks (propose/vote — values TBD by community)
  - [ ] Square root voting power calculation (TBD by community)
  - [ ] Quorum check (100 wallets — TBD by community)
  - [ ] Category enum + supermajority for GOVERNANCE (66% — TBD by community)
  - [ ] Price oracle integration for USD thresholds (method TBD)
- [ ] 6.3 — Write tests
- [ ] 6.4 — Deploy to Sepolia testnet
- [ ] 6.5 — Full flow testing
- [ ] 6.6 — Contract review / audit
- [ ] 6.7 — Deploy to Ethereum Mainnet

---

## Phase 7: Frontend ↔ Contract Integration
> Goal: Replace all mock data with live on-chain reads/writes.

- [ ] 7.1 — Contract ABI + address config
- [ ] 7.2 — Replace mock proposals with on-chain reads
- [ ] 7.3 — Replace mock votes with on-chain reads
- [ ] 7.4 — Wire Create Proposal form to contract (real tx)
- [ ] 7.5 — Wire Vote form to contract (real tx)
- [ ] 7.6 — Wire stat cards to live data
- [ ] 7.7 — Display real on-chain vote messages
- [ ] 7.8 — Transaction status feedback (pending, confirmed, failed)
- [ ] 7.9 — Remove preview banner (or toggle to "LIVE" mode)
- [ ] 7.10 — Final end-to-end testing on mainnet
- [ ] 7.11 — Open-source repo setup (README, LICENSE, contributing guide)
