# Eagle Eye 2027 — Campaign Intelligence Platform

> Live election results dashboard with simulated real-time data — **Demo Build**

---

## Quick Start (Local)

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL running locally with an `eagle_eye` database

### 1. Install dependencies
```bash
npm install
```

### 2. Generate seed data
```bash
node packages/seed-data/src/generate.js
```
This produces `packages/seed-data/data/seed.json` — 546 polling units, 2184 result records, 55 wards across 5 LGAs.

### 3. Configure environment
```bash
cp .env.example apps/api/.env
```
Edit `apps/api/.env` and set your `DATABASE_URL`:
```
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/<dbname>
```

### 4. Start the API (Terminal 1)
```bash
cd apps/api
npm run dev
```
On first start: auto-creates all tables and loads seed data. The live-feed simulator starts immediately and drip-feeds result records every ~3 seconds.

### 5. Start the web app (Terminal 2)
```bash
cd apps/web
npm run dev
```

### 6. Open the dashboard
Navigate to **http://localhost:3000**

**Demo credentials:**
- Email: `director@demo.com`
- Password: `Eagle2027!`

---

## Architecture

```
eagle-eye/
  apps/
    web/          # Next.js 16 (App Router) + Tailwind + Recharts + Leaflet
    api/          # NestJS + TypeORM + Socket.io
  packages/
    shared-types/ # TypeScript interfaces shared between web and API
    seed-data/    # Synthetic data generator + seed.json fixture
```

## Demo Features

| Feature | Status |
|---------|--------|
| Login with demo credentials | ✅ |
| District-level results (default) | ✅ |
| LGA / Ward drill-down | ✅ |
| Bar chart (votes per party) | ✅ |
| Pie chart (vote share) | ✅ |
| Choropleth ward map (Leaflet) | ✅ |
| Ward rankings table | ✅ |
| Narrative situation report | ✅ |
| % reporting indicator (circular) | ✅ |
| Live Socket.io real-time updates | ✅ |
| Campaign performance tab | ✅ |
| POST /demo/reset to restart feed | ✅ |

## Simulation

The live-feed simulator runs as a background NestJS service:
- **546 PU batches** inserted in randomized order
- **~3 second interval** between batches (configurable via `SIMULATOR_INTERVAL_MS` in `.env`)
- Full run completes in **~27 minutes** at default speed
- Speed up for testing: `SIMULATOR_INTERVAL_MS=500`

## Reset the Demo

```bash
curl -X POST http://localhost:4000/demo/reset
```
Or click the **↺ Reset Demo** button in the dashboard header.

## Party Reference

| Party | Code | Color |
|-------|------|-------|
| All Progressives Congress | APC | Green |
| People's Democratic Party | PDP | Red |
| Labour Party | LP | Teal |
| New Nigeria Peoples Party | NNPP | Purple |

## 5 LGAs Covered

- Arochukwu
- Bende
- Isuikwuato
- Ohafia
- Umunneochi

---

*Demo build — synthetic data only. See `eagle-eye-project-plan.md` for the full MVP plan.*
