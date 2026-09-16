# Eagle Eye 2027 — Demo Build Brief

**For:** an agentic coding tool (e.g. Google Antigravity) to plan and execute.
**Background context:** `eagle-eye-project-plan.md` (the full architecture/decisions doc) — read it for the "why," this document is the "what to build now."
**Goal:** a shareable, working web demo of the live campaign results dashboard, driven entirely by synthetic data, that can be run start-to-finish in a client meeting.

**Explicitly out of scope for this build:** the Flutter mobile app, real OCR/result capture, the Ward Reconciliation Engine, full RBAC (multiple roles), real INEC data, and any authentication beyond a single hardcoded demo login. If asked to build any of these, stop and confirm scope first — they belong to the full MVP, not this demo.

---

## 1. Repo Structure

```
eagle-eye/
  apps/
    web/              # Next.js dashboard (the demo's only real UI)
    api/               # NestJS backend
  packages/
    shared-types/      # TS interfaces shared between web and api
    seed-data/         # Synthetic data generator + fixed JSON dataset
  docs/
    eagle-eye-project-plan.md   # full reference doc, copied in for agent context
```

Monorepo, single repo, GitHub collaborator access (no Org). Branch protection on `main`: require a PR + one review before merge.

---

## 2. Tech Choices (pinned for the demo — no substitutions)

- **Web:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Charts:** Recharts (bar chart, pie chart)
- **Map:** **Leaflet + OpenStreetMap tiles** — not Mapbox, for the demo — no API key/token friction, good enough for a 5-LGA choropleth at this scale. Mapbox can be revisited for MVP if richer styling is wanted later.
- **Backend:** NestJS + TypeScript
- **Database:** PostgreSQL (Docker container is fine for local/demo — doesn't need to be the final hosting choice yet)
- **Real-time:** Socket.io (server in NestJS, client in Next.js)
- **Local dev:** `docker-compose` bringing up Postgres + the API + the web app together, so the whole demo runs with one command.

---

## 3. Data Model (synthetic, demo-only)

Simplified from the full data model in the reference doc — no audit fields, no OCR fields, no reconciliation fields. Just what the dashboard needs to render.

```
Party        { id, name, short_code, color_hex }
LGA          { id, name }                                  -- 5 rows: Arochukwu, Bende, Isuikwuato, Ohafia, Umunneochi
Ward         { id, lga_id, name, baseline_classification }  -- baseline_classification: 'strong' | 'competitive' | 'weak'
PollingUnit  { id, ward_id, name, registered_voters }
ResultRecord { id, polling_unit_id, party_id, votes, reported_at }
ActivityMetric { id, ward_id, events_conducted, volunteers_active, communities_reached, support_growth }
```

**Seed data generator** (`packages/seed-data`): produce ~500 PollingUnit rows spread realistically across the 5 LGAs/wards (don't need real ward counts to match Section 11's "~50+ wards" exactly — a plausible distribution is enough for a demo), 2–4 synthetic parties, and one `ResultRecord` per PU per party (not yet inserted into the live DB — held as a JSON fixture that the live-feed simulator reads from).

---

## 4. Backend API (NestJS)

**REST endpoints:**
- `GET /dashboard/summary?level=district|lga|ward&id=<id>` → aggregated vote totals per party, total votes, % of PUs reporting at that level, plus the templated narrative string (see Section 6).
- `GET /dashboard/wards?lga_id=<id>` → ward list with: leading party, margin, baseline classification, % reporting — feeds the ranked table and the map.
- `GET /dashboard/activity?lga_id=<id>` → campaign performance metrics per ward (events/volunteers/etc.) for the secondary dashboard.
- `POST /demo/reset` (dev-only, not for production) → clears inserted ResultRecords and restarts the live-feed simulator from zero, so the demo can be re-run without a server restart.

**WebSocket:**
- Event `result:update`, emitted every time the simulator inserts a new batch of ResultRecords — payload is just `{ ward_id }` or `{ lga_id }` so the client knows what to refetch, rather than pushing the full dataset over the socket.

---

## 5. Simulated Live Feed

A background process in `apps/api` that:
1. On startup (or on `/demo/reset`), reads the seed-data JSON fixture.
2. Every few seconds, inserts a small batch of `ResultRecord` rows (e.g. one polling unit's worth at a time) in a randomized-but-plausible order — not all-at-once, and not strictly sequential by PU ID (real reporting doesn't arrive in ID order).
3. Emits `result:update` via Socket.io after each insert.
4. Runs until all seed data is inserted (~5–10 minutes total), so a full demo run fits inside a client meeting without needing to be sped up or slowed down live.

---

## 6. Web Dashboard — Screens & Components

**Single screen, single login:**
- Hardcoded demo credentials (e.g. `director@demo` / a fixed password) — no real auth flow, no MFA, no multi-role switching. A login screen still exists cosmetically, since the client should see "this is what leadership logs into."

**Dashboard layout:**
- **Top-level filter:** District (default) / LGA / Ward, driving all components below.
- **Bar chart:** vote count per party at the selected level.
- **Pie chart:** vote share (%) at the selected level.
- **Choropleth map (Leaflet):** wards colored by leading party or margin size; clicking a ward drills down (updates the top-level filter to that ward).
- **Ranked table:** wards sorted by margin or performance vs. baseline classification; clicking a row also drills down.
- **Narrative text panel:** templated summary (e.g. *"With 62% of polling units reporting, [Party A] leads with 54% to [Party B]'s 41%. [Ward X] is the strongest-performing ward; [Ward Y] is underperforming its baseline."*) — generate this from the same aggregated numbers the charts use, never a separate calculation.
- **% reporting indicator:** visible near every chart, not just once on the page — de-emphasize (visually, e.g. muted styling) any view where reporting completeness is very low.
- **Secondary panel/tab:** the campaign performance dashboard (events conducted, volunteers active, communities reached, support growth) from `ActivityMetric`, to show the platform isn't single-purpose.

**Visual style:** carry over the pitch deck's branding — dark navy background, gold/amber accents — so the demo feels continuous with what the client already saw in the original proposal, not a generic dashboard template.

**Live behavior:** on receiving `result:update`, refetch only the affected level's data and animate the change (e.g. bar height transition) — the demo's whole point is that it visibly updates without a manual refresh.

---

## 7. Acceptance Criteria (how to verify "done")

- [ ] `docker-compose up` brings up Postgres + API + web with no manual steps beyond that.
- [ ] Logging in with the demo credentials shows the dashboard, defaulted to district-level view.
- [ ] Within a few seconds of the live-feed simulator inserting new results, the bar chart, pie chart, map, ranked table, and narrative text all update without a page refresh.
- [ ] Clicking a ward on the map or in the ranked table drills down to that ward's own view, and back up again.
- [ ] % reporting is visibly shown and changes as more PUs report.
- [ ] A full simulated run completes in 5–10 minutes and can be restarted via `/demo/reset` without restarting the server.
- [ ] The UI is visually consistent with the Eagle Eye 2027 pitch deck's navy/gold branding.

---

## 8. Suggested Build Order

1. Repo scaffold (monorepo, shared types, docker-compose skeleton).
2. Database schema + seed-data generator (produces the JSON fixture).
3. Backend REST endpoints against seeded (static, not-yet-live) data.
4. Socket.io wiring + the live-feed simulator.
5. Web dashboard: layout + bar/pie chart components against the REST endpoints.
6. Add the map and ranked table + drill-down interaction.
7. Add the narrative text panel.
8. Add the login screen + campaign performance secondary panel.
9. Branding/styling pass to match the pitch deck.
10. Deploy to a shareable URL (Render/Vercel) for the actual client meeting.
