# Project memory

## Product intent & audience

- Phoenix Pulse: a live trading dashboard (Vite + React + Tailwind) cloning the visual style of reference screenshots/videos (dark market workspace, likely MT5/exchange-like).
- Must show all trading instruments: Forex pairs, metals, indices, crypto, commodities.
- Target audience: traders expecting a real-time, production-quality market terminal.
- Referenced GitHub repo (`mwasetembo-hash/market-phoenix-pulse`) contained only a brief; app was rebuilt in this workspace.

## Brand personality & voice

- "Phoenix Pulse" identity: energetic, live, professional trading-platform feel.
- UI copy should read like a real broker/exchange terminal: concise, data-first.

## Visual design & UX direction

- Dark theme market workspace, live-ticking price motion, animated live-style charts.
- Layout patterns built so far: main dashboard with chart panel, market scanner, watchlist with search + filters, trading signals, buy/sell order controls.
- Avoid blank placeholders; every panel populated with realistic instrument data.
- Icons via lucide-react (per `.bolt/prompt` global instructions).

## Decisions, constraints & rationale

- Live prices are currently simulated ticks; real quotes require a market-data provider connection (credentials must go in secure storage, never hardcoded — keep auth/keys out of the repo).
- Reference links are Facebook reels; frames could not be extracted, so design is inferred from described content.
- Stack constrained to existing template (no extra UI/icon packages) per `.bolt/prompt`; use `@/` path alias.
- Codebase passes type-check, lint, and production build as of last turn.

## Open questions & assumptions

- Which market-data provider to use for real live quotes (and whether user will supply a key/endpoint via secure env)?
- Whether "connect live" means real broker execution (orders) or display-only live quotes — order controls are UI-only so far.
- Exact fidelity target: screenshots/videos unavailable for pixel comparison; user may request corrections against them.
- Unspecified: watchlist persistence, auth/login flow, instrument list source (static vs API-fed).