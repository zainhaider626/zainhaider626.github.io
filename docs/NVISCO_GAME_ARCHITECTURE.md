# NVISCO — Full Business Simulation Architecture
Version 1.0 · Product direction: Full business simulation (Option C)

## 1. Product definition

NVISCO is a browser-first, persistent business simulation. Each player founds and manages a fictional company, develops operations, produces and sells goods or services, hires staff, researches improvements, enters new markets, acquires other virtual businesses and competes in a shared global economy.

Real-world companies are a separate platform layer. They may have public profiles and participate in explicitly designated real-company events after review. A player's fictional company is never represented as a real company, and simulated performance is never presented as real-world company performance.

Product promise: **Build a company. Master an industry. Expand across the world.**

## 2. Product pillars

1. A believable business: cash flow, costs, people, products, capacity, supply chains, customers, risk and strategy.
2. A living world: regional markets, changing demand, NPC competitors, events and asynchronous player trade.
3. Meaningful progression: unlocks are earned through capability and decisions, not repetitive tapping or paid rank boosts.
4. Fair competition: server-authoritative calculations, transparent scoring and auditable results.
5. Professional identity: a premium management interface suitable for adults, founders, students and business professionals.

## 3. Core player loop

1. Review the CEO briefing: cash, sales, inventory, staff, alerts and market conditions.
2. Choose a business decision: price a product, order inputs, schedule production, hire, train, market or invest.
3. The simulation resolves production, payroll, sales, market changes and expenses on scheduled ticks.
4. Read the operating report: what happened, why it happened and what needs attention.
5. Reinvest profit or correct a weak operation.
6. Unlock capabilities, expand to another market, compete in a league or acquire a virtual business.
7. Repeat with more complex decisions as the company scales.

No tap-to-earn requirement. The company should continue operating while the player is offline; users return to make decisions, not to hold a button.

## 4. Starting experience and tutorial

### Founding
- Create a player account and choose a display name.
- Found one fictional holding company with a unique name and visual identity.
- Choose a starting country/market and one initial sector.
- Select a beginner business model from a small balanced set: electronics workshop, food producer, software studio or retail operator.
- Receive a modest, identical starting capital package and a guided first operating plan.
- Clearly label the entity as a fictional NVISCO simulation company.

### Guided first 30–45 minutes
- Place the first facility or operating unit.
- Select one starter product/service.
- Acquire required inputs or capacity.
- Set a price and start the first production/service cycle.
- Make the first sale to NPC demand.
- Review the income statement and cash movement.
- Complete a first decision mission and unlock the next management screen.

The tutorial teaches the business loop in context. It should not dump every financial term on a new player.

## 5. Company and operating model

A player controls a holding company. It may own several virtual business units over time. Each business unit has a sector and catalogue, facilities and capacity, employees and skill mix, inventory and suppliers, pricing and marketing, research level, operational upgrades, revenue, direct costs and overhead.

### Management departments
- Operations: facility capacity, production schedules, maintenance, quality and utilisation.
- Finance: treasury, budgets, unit economics, cash flow, credit and debt repayment.
- Human resources: headcount, wages, training, morale, productivity and retention.
- Research & development: unlock product tiers, process efficiency and new recipes.
- Marketing & sales: brand awareness, customer acquisition, demand and channel strategy.
- Procurement & logistics: supplier selection, lead times, shipping, storage and stockouts.
- Strategy: market entry, diversification, partnerships, mergers and acquisitions.

Department upgrades should unlock useful decisions, not merely multiply a single score.

## 6. Economy and simulation rules

### Server-authoritative simulation
All money, inventory, production, market clearing, scoring and progression are calculated on the server. The browser submits decisions; it never decides the authoritative outcome.

### Time model
- Use a globally consistent UTC simulation clock.
- Start with an hourly operating tick for production, wages, upkeep and market settlement.
- Allow user actions (orders, hiring, price changes, facility setup) between ticks.
- Add a visible next-settlement timer and an event log.
- Run deterministic tests by advancing the simulation clock in a test environment.
- Never require users to stay online for a tick.

### Financial model
Every business event creates balanced ledger entries. Track cash, inventory and fixed assets; later add receivables/payables; revenue, cost of goods sold, payroll, logistics, maintenance, marketing, taxes and financing costs; profit and loss, cash flow and a simplified balance sheet.

Do not let players create money by refreshing, retrying or manipulating client requests. Use decimal-safe currency handling and idempotent transaction IDs.

### Production and supply chain
Products have recipes: inputs, labour, energy/overhead, processing time and output quantity. Production is limited by facility capacity and available inputs. Intermediate goods can be sold or used by another facility. NPC firms fill missing early-game demand and supply so the market is useful before the player population grows.

### Market model
- Separate regional markets with different demand, input availability, wages, shipping cost and market events.
- Start with NPC demand and NPC suppliers.
- Add player-to-player buy/sell orders after the first stable production loop.
- Market prices move within published bounds based on supply, demand and event modifiers.
- Display price history, volume and reasons behind notable price changes.
- Avoid real-world securities, real investment advice or real-money trading.

### Countries and continents
Continent unlocking should be a progression and market-entry system, not an arbitrary click gate. A player opens a new region by meeting requirements such as capital reserve, operational rating, logistics capability and a market-entry mission.

Recommended rollout: home market and one neighbouring market; remaining Asia markets; Europe; Middle East & Africa; North America; South America and Oceania.

## 7. Business sectors and content scope

Do not launch dozens of shallow sectors. Start with three connected sectors:
1. Manufacturing: components, materials, assembly and finished products.
2. Technology: software, digital services, R&D and subscriptions.
3. Retail & distribution: procurement, inventory, pricing and customer demand.

Add food/agriculture, energy, transport/logistics, healthcare and consumer goods after the first economy is balanced.

Each sector needs a coherent chain of products, inputs, facilities, customers and decisions. Content depth is more valuable than a huge list of disconnected businesses.

## 8. Progression and retention

- Company level: accumulated operational capability, not only wealth.
- Player level: learning, participation and completed challenges.
- Skill specialisations: operations, finance, innovation, sales and global expansion.
- Achievements: first product sold, positive cash flow, first export, first profitable quarter, first acquisition.
- Daily CEO briefing: a short decision or operational review, not a compulsory login streak.
- Weekly market events: supply shock, demand surge, logistics disruption, technology shift or regulatory change.
- Seasonal leagues: 6–8 week competitive windows with published rules and rewards.
- Legacy: preserve founder history, achievements and trophies between seasons.

Avoid punitive offline decay. A player who misses a day should not lose their company simply for being away.

## 9. Competition and rankings

Keep rankings separate:
1. Virtual company rankings: simulated company valuation, operating health, reliability and competitive achievements.
2. Player rankings: skill, mission results, season points and fair-play record.
3. Real-company events: separate, explicitly labelled events involving real organisations.

Do not rank virtual firms by cash balance alone. Use a published score combining sustainable profitability, asset utilisation, customer reliability, research capability, market reach and financial resilience. Publish weights and scoring windows. Add anti-collusion checks and audit trails before enabling public prizes.

## 10. Acquisitions, groups and advanced play

After the economy is stable:
- Acquire NPC-owned or player-owned virtual businesses through a reviewed offer process.
- Support mergers, subsidiaries and holding-company structures.
- Create player business groups with shared goals and optional member-only trade.
- Add contracts and supply agreements with delivery dates and clearly explained penalties.
- Add lending only after credit risk, defaults and recovery rules are tested.
- Add stock/share mechanics only after a robust equity and valuation model exists.

These are phase-two/three features, not launch blockers.

## 11. UI / UX architecture

The interface should follow the supplied dark competition and management references: navy/graphite surfaces, restrained electric blue/violet lighting, clear hierarchy, compact data, strong spacing and real company/product imagery. Avoid excessive gradients, neon borders, cartoon mascots and decorative cards with no function.

### Primary navigation
- Command Centre: CEO briefing, alerts, KPIs, next tick and priorities.
- My Company: company overview, organisation chart, departments and assets.
- Operations: facilities, production queue, inventory and quality.
- Market: goods catalogue, prices, orders, suppliers and sales.
- Finance: cash flow, profit/loss, assets, liabilities and ledger.
- People: employees, roles, wages, training and morale.
- Research: technology tree and product development.
- World Map: continents, countries, market-entry requirements and owned locations.
- Competition: leagues, tournaments, rival firms and season progress.
- Group: alliances, contracts and communications (later).
- Profile: player identity, achievements, history and settings.

Desktop: persistent left navigation, compact top status bar, central work area and contextual right rail. Mobile: bottom navigation for key destinations, full-screen management panels and responsive tables/cards. Every metric has a label, timeframe and explanation. Every action previews cost, benefit, risk and completion time before confirmation. Empty states teach the next action rather than displaying fake data.

Use real company logos only for real-company profiles; use original fictional identities for player-created companies.

## 12. Technical architecture

The existing site is a static GitHub Pages HTML project. It is suitable for marketing/engineering pages but not sufficient as the authoritative multiplayer simulation backend.

Recommended structure:
- Marketing site: keep the existing GitHub Pages site and preserved engineering page.
- Game frontend: separate application at play.nvisco.com (or equivalent), built with Next.js/React and TypeScript.
- Authentication and database: Supabase Auth + PostgreSQL with row-level security.
- Game API: server-side application services for commands and queries.
- Simulation worker: scheduled worker that processes hourly ticks, market settlement and scheduled events.
- Storage: object storage for user-uploaded logos and company assets, with file validation.
- Observability: structured logs, error monitoring, audit events, backups and admin tools.

Do not put service-role keys, secrets or authoritative simulation rules in browser JavaScript. The simulation worker must be idempotent and safe to retry.

### Core services
1. Identity and access.
2. Company and ownership.
3. Facilities and production.
4. Inventory and supply chain.
5. Market and order matching.
6. Finance and double-entry ledger.
7. Workforce and skills.
8. Research and progression.
9. World map and regional markets.
10. Competition and rankings.
11. Notifications and event feed.
12. Moderation and administration.

### Core data entities
users, player_profiles, companies, company_members, business_units, countries, regions, markets, market_events, facilities, facility_upgrades, production_recipes, production_jobs, products, resources, inventory_lots, suppliers, purchase_orders, market_orders, trades, price_history, employees, roles, training_records, accounts, ledger_entries, financial_periods, research_projects, technologies, achievements, player_progress, competitions, seasons, fixtures, entries, results, scoring_events, acquisitions, contracts, alliances, notifications, audit_logs and admin_reviews.

## 13. Security, fairness and trust

- Enforce ownership and role permissions server-side.
- Validate every command and rate-limit sensitive endpoints.
- Use idempotency keys for financial and market commands.
- Keep immutable ledger and competition-result history.
- Detect duplicate accounts, transfer loops, market manipulation and collusion.
- Review user-submitted logos and company names for impersonation.
- Clearly label NPC businesses, fictional player businesses and real organisations.
- Never imply a real company has joined, endorsed or sponsored NVISCO without confirmation.
- Do not sell XP, rank points or competitive advantages.
- Publish rules for season scoring, appeals, moderation and account closure.

## 14. Delivery roadmap

### Phase 0 — Product and economy specification
Confirm starter sector, starter country, starting capital and first production chain. Write and test economy formulas in a spreadsheet/headless simulator. Define the first 20–30 products/resources and NPC demand. Create screen wireframes and interaction flows. Agree on the visual design system before building more pages.

### Phase 1 — Playable single-company MVP
Authentication and company founding; one home market and three starter sectors; facilities, inputs, production, inventory and NPC sales; cash ledger, operating report and tutorial; server tick worker and admin inspection tools; responsive command centre, operations and market screens.

### Phase 2 — Persistent multiplayer world
Player-to-player market; more regions and country modifiers; workforce, R&D and marketing; player profiles, achievements and virtual company rankings; notifications and event feed.

### Phase 3 — Competition and social systems
Seasonal leagues and tournament brackets; alliances, contracts and rivalries; acquisitions and holding companies; anti-collusion and result review.

### Phase 4 — Real-company platform
Official company registration and review; verified company profiles and brand assets; separate real-company events and sponsorship inventory; clearly separated real-company and virtual-company rankings.

## 15. Launch acceptance criteria

The MVP is not ready until:
- A new player can found a company and complete the tutorial without admin intervention.
- A facility can produce a product using inputs and capacity constraints.
- A product can be sold to NPC demand and the ledger reconciles.
- The company continues operating while the player is offline.
- A tick can be replayed safely without duplicating money or inventory.
- A player cannot alter cash, inventory, XP or scores through browser tools.
- Mobile users can complete the core management loop.
- The UI explains why revenue, costs, stockouts and market prices changed.
- No fake player counts, company participation, rankings or match results appear.

## 16. Explicitly out of scope for the first release

Tap-to-earn mechanics; real-money investing, crypto or gambling; paid competitive boosts; unbounded real-time simulation; huge sector catalogues without functioning supply chains; real-company performance claims based on fictional game scores; public company tournaments before result verification and moderation exist.

**Product decision:** build a small, coherent and playable economy first. Add breadth only after the first business loop is enjoyable, understandable, fair and technically reliable.
