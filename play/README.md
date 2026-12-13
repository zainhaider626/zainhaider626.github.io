# NVISCO Workshop Simulation — Alpha Prototype

This is the first playable, guided single-player prototype for the NVISCO business simulation.

## Run it

- Open `play/index.html` in a modern browser, or publish the branch/repository with GitHub Pages and visit `/play/`.
- No build step, package manager, API key, or backend is required.
- Progress is saved in the browser's local storage. Use **My company → Export save file** to keep a backup.

## Included gameplay

1. Found a company and name its founder.
2. Purchase component kits (120 credits each).
3. Manufacture sensor modules (one kit plus 35 credits labour/utilities per unit; up to 10 units per batch).
4. Sell finished products into a simulated NPC market (reference price 320 credits, demand varies by operating day).
5. Review cash, inventory, revenue, expenses, profit, ledger and management report.
6. Export/import a local save or reset the company.

## Important limitations

This is a local alpha prototype, not the production multiplayer game. It does not have user accounts, cloud saves, shared markets, real-time competitors, server-side simulation, payment processing, real company data, or protection against browser-side save editing. The market and demand rules are intentionally simplified for testing the first gameplay loop. Credits are fictional.

The production architecture remains documented in `docs/NVISCO_GAME_ARCHITECTURE.md`. A production release requires a server-authoritative backend, database, authentication, scheduled simulation worker, validation, monitoring, and deployment/security configuration. Do not collect real personal or payment data in this prototype.

## Next production milestones

- Playtest and balance the first tutorial loop.
- Define product recipes, supplier pricing, demand curves and accounting rules.
- Implement authenticated player profiles and server-authoritative company state.
- Add scheduled offline simulation ticks and persistent market state.
- Add automated tests, migrations, monitoring, backups and production deployment.
