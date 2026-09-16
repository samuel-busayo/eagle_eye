# Eagle Eye 2027 — Product & Technical Delivery Plan

*Written as a senior fullstack engineer / product manager / UI-UX engineer would scope it: what gets built, in what order, how AI-assisted development fits in, and what "done" means at each gate.*

**Format:** Web app (command centre) + Flutter app (field agents), one shared NestJS backend.
**Delivery model:** Demo (client approval gate) → Full MVP → Election-day hardening.
**Starting point:** No existing infrastructure — greenfield build, two-person team, agentic AI used throughout development.

---

## 1. Delivery Strategy: Demo → MVP

Building the whole platform before anyone outside the two of you sees it is the highest-risk path — months of work before a client can say "yes, this is right" or "no, change direction." Instead:

**Demo phase (client approval gate):** a thin, real, end-to-end slice — not mockups, not slides — that proves the two hardest and most convincing parts of the system actually work. If the client approves the demo, the full MVP build proceeds with confidence the core mechanics are validated. If they want changes, that's cheap to absorb now and expensive to absorb after the full platform is built.

**Full MVP:** everything from the demo, hardened and expanded to the complete feature set needed to run the actual campaign and election day.

**Election-day hardening:** load testing, rehearsal, and stress-testing the result-capture pipeline specifically — this component gets zero tolerance for bugs because it can't be patched mid-election.

The original pitch deck's calendar (Aug 2026 → Jan 2027) has been set aside — this plan is phase-based, not date-based, so it doesn't erode as real time passes.

---

## 2. Demo Scope — What Gets Built First

**Pivoted scope:** no EC8A(I) sample sheets exist yet, and the client's actual interest for this demo is the web app — dashboard, data representation, visuals, statistics, and interpretation — not the mobile capture flow. That's a genuinely good simplification: it removes the one dependency (real result sheets) that would have blocked the original demo plan, and lets the demo focus entirely on the part that's easiest to make visually convincing fast.

**The demo proves one thing:** *"this is what leadership sees during the campaign and on election night — and it's readable, live, and trustworthy-looking, not a spreadsheet."* The Flutter capture/OCR pipeline is deferred entirely — it becomes an MVP-phase build item once real EC8A(I) samples are sourced.

**Included in the demo (all web app):**
- **Live results dashboard** for the full district (all 5 LGAs) — bar chart, pie chart, choropleth ward map, ranked table, and the templated narrative summary, all driven from **realistic seeded/synthetic data** rather than real submissions.
- **A simulated "live" feed** — a background script feeds synthetic result records into the system on a timer (e.g. every few seconds), so the dashboard visibly updates in real time via the Socket.io push, exactly as it would on real election night. This sells the "live intelligence" promise without needing the mobile app at all.
- **Drill-down interaction:** click a ward on the map or in the ranked table to see its polling-unit-level breakdown — demonstrates the District → LGA → Ward → PU rollup from Section 7.
- **Campaign performance dashboard** (Pillar 3) alongside the results view — ward performance ranking, activity/volunteer metrics — also seeded, showing the platform isn't single-purpose.
- **Basic login**, one role (Director-level, full access) — just enough to frame the experience as "this is what leadership logs into," without building the full RBAC matrix yet.

**Explicitly deferred to MVP:**
- The entire Flutter field-agent app (capture, OCR, offline queue) — now an MVP-phase build item, pending real EC8A(I) samples.
- Full voter/supporter/volunteer CRM (Pillar 2)
- Sentiment & community intelligence module (Pillar 4)
- Full RBAC across all 7 roles
- Tamper-evident hash chain, statistical anomaly detection, PVT methodology
- Real polling-unit register data (register not yet finalized against INEC data)
- NDPR-compliant data handling processes (needed before real voter data loads, not before a demo built on synthetic data)

**Why this scope:** it's the fastest path to something that looks and feels like the finished product's payoff moment — a live, interpretable results dashboard — without being blocked by the one missing input (real result sheets) or by work (mobile capture, OCR) the client isn't evaluating in this round. It also means the demo build can start immediately.

---

## 3. User Roles (full MVP)

| Role | Count (approx) | Core needs |
|---|---|---|
| Campaign Director | 1 | Full visibility, executive dashboard |
| LGA Monitoring Supervisor | 5 (one per LGA) | Ward-level rollups, escalation |
| Ward Verification Officer | ~50+ | Verify PU reports against images |
| Polling Unit Agent | 500+ | Submit structured reports, fast + offline-friendly |
| Community Intelligence Network | Variable | Submit sentiment/survey data |
| Volunteers | Variable | Log activity, view assigned tasks |
| System Admin | 2 (the two of you) | User/role management, system config |

---

## 4. Role-Based Access Control (RBAC)

**Core principle: least privilege, scoped by geography.** Every non-admin role only sees/acts on data within its assigned Polling Unit, Ward, or LGA.

**Full permissions matrix:**

| Module | System Admin | Director | LGA Supervisor | Ward Officer | PU Agent | Volunteer/Community | Desk Operator |
|---|---|---|---|---|---|---|---|
| User & role management | Full | — | — | — | — | — | — |
| PU/Ward/LGA register | Full | View | Edit (own LGA) | View (own ward) | View (own PU) | — | View |
| Voter/Supporter DB | Full | View | Edit (own LGA) | Edit (own ward) | Edit, limited fields (own PU) | — | — |
| Activity/event logging | Full | View | View (own LGA) | View (own ward) | — | Create (own ward) | — |
| Sentiment/community intel | Full | View | View (own LGA) | Create/View (own ward) | — | Create (own ward) | View (Intel desk) |
| Resource allocation heat map | Full | View | View (own LGA) | — | — | — | — |
| Incident reporting | Full | View | Resolve (own LGA) | Escalate (own ward) | Create (own PU) | — | Manage (Incident desk) |
| Result capture | Full | — | — | — | Create/Edit (own PU, pre-submission) | — | — |
| Result verification | Full | — | View (own LGA) | Verify (own ward) | — | — | Verify (Verification desk) |
| Results dashboard (live) | Full | Full | Own LGA | Own ward | — | — | Full (Results desk) |
| Audit log / chain of custody | Full (read-only, even for admin) | — | — | — | — | — | — |

**Design rules:**
1. **The audit log is append-only, even from admin accounts** — otherwise "tamper-evident" isn't actually true.
2. **PU Agents never see other PUs' results or the live dashboard** — limits blast radius if one account is compromised, and prevents any submission being influenced by seeing early trends.
3. **Capture and verification are always different people** — separation of duties on every result.
4. **Two-person approval for sensitive config changes** — including the fraud-detection thresholds below.
5. **MFA scales with privilege** — required for Admin/Director/Supervisor; field roles use phone + PIN, device-bound.
6. **Time-bound accounts** — field roles tied to the campaign period, easy to bulk-deactivate after election day.
7. **Every view is logged, not just every edit** — for data this sensitive, who looked matters as much as who changed something.

---

## 5. Data Model (core entities)

```
LGA (5) -> Ward (~50+) -> Polling Unit (~500+)
  PU has: assigned PollingUnitAgent, ReportSubmissions, ResultCapture

Person: role (Voter/Supporter/Volunteer/Stakeholder/Agent/Officer/Supervisor),
  contact info, ward/PU assignment, engagement history,
  supporter classification (Supporter/Likely/Undecided/Influencer)

Incident: location, type, severity, status, timestamps (SLA-tracked)

SentimentReport: source, ward, notes, date

ResultCapture (see Section 6 for full audit fields):
  polling_unit_id OR ward_id, agent_id, image, capture metadata,
  extraction layers, edit diff, submission metadata, audit chain link

WardReconciliation (see Section 6):
  ward_id, calculated_total (sum of PU ResultCaptures), pu_count_included,
  pu_count_total, reported_total (from Ward Officer's own capture),
  margin_absolute, margin_percent, flagged (bool), threshold_used,
  linked_incident_id, timestamps
```

---

## 6. Result Capture & Ward Reconciliation Engine

This is the most sensitive piece of the whole system — it needs to survive scrutiny. **Scope decision: PU and Ward levels only for MVP.** LGA/District-level capture (EC8C(I)/EC8D(I)) is set aside — the reconciliation mechanism below is where the real integrity check happens, and extending it further up the chain is a documented future extension, not a current build item.

**Forms in scope:**

| Form | Level | What it captures |
|---|---|---|
| **EC8A(I)** | Polling Unit | Raw vote counts as counted at the PU |
| **EC8B(I)** | Ward | Ward Collation Officer sums all EC8A(I) sheets in the ward |

*(EC8C(I) LGA and EC8D(I) district forms exist in the official chain but are out of scope for this build — noted for a possible future extension.)*

**Capture flow (same pipeline at both levels):** Capture (photo + GPS + timestamp + agent/officer ID) → Extraction → Verification (reviewer corrects) → Submission → Audit record.

**Extraction — two-layer combo, decided:**
- **On-device:** TensorFlow Lite boxed-digit model for handwritten vote-count fields (accuracy-critical, works offline) + Google ML Kit for printed labels/headers.
- **Server-side, on upload:** independent re-extraction via Google Document AI, separate from the human reviewer's own reading. A mismatch is a distinct, automatic flag.

Straight general-purpose OCR was rejected — these forms are handwritten boxed digits, often smudged or carbon-copy, a different problem from reading printed text. Each level is recorded in **both figures and words**, so the numeral-vs-word cross-check applies at both PU and Ward.

**The core mechanism — Ward Reconciliation:**

1. **PU Agents** submit their EC8A(I) captures as they're counted at each polling unit.
2. **The system calculates a running ward total** by summing every PU submission received so far within that ward — live, updating as each new PU comes in.
3. **Ward Verification Officers independently capture EC8B(I)** — the official ward collation total, as announced at the ward collation centre — through the same capture/OCR/verify pipeline.
4. **On submission of the Ward's EC8B(I), the system compares two independently-derived numbers:** the calculated total (bottom-up, from Eagle Eye's own PU captures) against the reported total (the officially announced EC8B(I)). This is a genuine independent check — the two numbers come from different sources, not the same data counted twice.
5. **The system computes a margin of error** (both absolute and as a % of the calculated total) and flags the ward if it exceeds a threshold.
6. **On a flag, the system automatically creates an Incident** (Section 4/5) and notifies the **LGA Monitoring Supervisor** for that ward, surfacing it on the **Incident Desk** in the Situation Room for escalation and physical investigation — this becomes a formal, logged incident, not just a dashboard color change.

**Design details worth locking in:**
- **The margin threshold should be a percentage of the calculated total, not a flat vote count** — a 5-vote discrepancy means something very different in a 200-voter ward versus a 20,000-voter ward. Runtime-configurable, same as the drift/edit-duration thresholds.
- **Compare against the same population.** If only 8 of a ward's 12 PUs have reported when the EC8B(I) arrives, the "calculated total" should be clearly marked as partial (`pu_count_included` vs `pu_count_total` in the data model) — a flag triggered against an incomplete calculated total is much weaker evidence than one against a fully-reported ward, and the dashboard should visually distinguish the two.
- **The flag is a starting point for investigation, not an accusation** — it tells the Incident Desk where to look, not what happened. The incident record should capture the outcome of the physical follow-up (confirmed error, resolved discrepancy, confirmed irregularity), closing the loop.

**Full audit record (per capture, PU or Ward level):**
```
ResultCapture
 - polling_unit_id OR ward_id, agent_id, image (original, untouched)
 - capture_timestamp, capture_gps {lat,lng}
 - extracted_data_raw (on-device OCR, pre-edit)
 - submitted_data_final (post reviewer correction)
 - server_reextraction (independent Document AI pass, post-upload)
 - edit_diff, edit_start/end_timestamp, edit_duration
 - submission_timestamp, submission_gps {lat,lng}
 - location_drift_meters (derived, flagged if over threshold)
 - capture_to_submission_duration
 - network_log (connection samples between capture and upload)
 - audit_chain_hash (see below)
```

**Tamper-evident audit chain (top state-of-the-art recommendation):** each record's hash includes the previous record's hash (`sha256(previous_hash + this_record)`), so any retroactive edit at the database level breaks the chain and is provably detectable — no blockchain needed, just an append-only hash-chained log. This is what turns "we logged it" into "we can prove it wasn't altered."

**Flag thresholds (location drift, edit duration, and the new reconciliation margin) are all admin-configurable at runtime, not hardcoded** — tunable as real field data comes in, restricted to System Admin, gated by two-person approval, with every change itself logged (old value, new value, requester, approver).

---

## 7. Live Results Dashboard (monitoring end)

Aggregation rolls up automatically: **Polling Unit → Ward → LGA → District.** Note: this is display-level aggregation (summing Ward totals up for the district-wide view) — it's separate from the independent reconciliation check in Section 6, which is scoped to PU vs. Ward only for MVP.

| Format | What it shows |
|---|---|
| Bar chart | Vote count per party, at whichever level is selected |
| Pie chart | Vote share (%) at that level |
| Choropleth map | Wards/PUs color-coded by leading party or margin |
| Ranked table | Wards sorted by margin or performance vs. baseline |
| Narrative summary | Auto-generated plain-language readout, refreshed live |

**Narrative approach:** templated (fill-in-the-blank from verified numbers, can't hallucinate) as the reliable base, with an optional LLM layer on top purely to rephrase those same numbers into a more natural briefing style — never a separate source of truth.

**"Winning/losing" is defined against a baseline**, not raw counts: each ward's pre-election Strong/Competitive/Weak classification (from the Resource Allocation Engine) plus live opponent margin. Every chart also shows **% reporting**, since early partial results can look dramatic and mean nothing yet.

**Statistical integrity layer:** the Ward Reconciliation Engine (Section 6) is the primary integrity check for this MVP. Benford's Law digit analysis, turnout-vs-registered-voter outlier detection, and a full **PVT (Parallel Vote Tabulation) sampling methodology** remain noted as future extensions once the reconciliation engine is proven out, rather than built alongside it now.

---

## 8. Technology Stack (final)

**Web app (command centre):** Next.js (React) · Recharts/D3 · Mapbox GL/Leaflet · Socket.io client for real-time updates.

**Flutter app (field agents):** Native camera/GPS · TensorFlow Lite + Google ML Kit (on-device OCR) · Drift (local offline queue — chosen over plain `sqflite`/Hive/Isar because the queue needs relational structure, type-safe queries, and reactive streams for live "pending upload" counts) · `workmanager` for background sync · offline-cached map tiles.

**Backend:** Node.js + TypeScript + **NestJS** (decided over a Python or Rust whole-stack build — full TS alignment with the frontend, strong fit for election-day concurrency, and NestJS's structure maps cleanly onto the RBAC design). PostgreSQL as the primary database.

**Real-time & jobs:** Socket.io + Redis adapter for live dashboard push · BullMQ (Redis-backed) for background work — server-side OCR re-extraction, aggregation recompute, anomaly-detection runs, audit-chain writes.

**Storage:** Cloudflare R2 for result-sheet images — cheaper repeated-read egress than S3, private buckets, signed URLs.

**Auth:** custom NestJS + Passport.js + JWT (short-lived access + refresh tokens), TOTP-based MFA for privileged roles — built in-house rather than a third-party SaaS, because the RBAC's geo-scoping, device-binding, and view-logging needs are easier built at the same layer as the audit chain than bent around an external product.

**Future optional extractions (not built at launch):** a standalone **Python** service if statistical anomaly detection grows more sophisticated; a standalone **Rust** service if the audit hash-chain ledger needs stronger guarantees than the main backend offers. Neither justified until there's a concrete need — a two-person team maintaining extra languages from day one is a real cost.

**Monitoring & ops:** Sentry (all three codebases) · Better Uptime · Pino structured logging · GitHub Actions CI/CD · k6 for load testing · Jest + Flutter's test framework.

---

## 9. Agentic AI in the Build Process

With a two-person team, agentic AI coding tools (e.g. Claude Code) should be treated as a force-multiplier on the mechanical parts of the build — not as a replacement for judgment on the parts that carry real risk.

**Where agentic AI should do the heavy lifting:**
- Scaffolding NestJS modules, controllers, and RBAC guards from the permissions matrix in Section 4 — this is repetitive, well-specified work an agent can generate quickly and correctly once the matrix is locked.
- Generating Flutter screens/widgets for standard CRUD flows (registers, forms, list views).
- Writing unit/integration tests, k6 load-test scripts, and CI/CD pipeline configs.
- Database migrations and Prisma/TypeORM schema generation from the data model in Section 5.
- Generating seed/mock data for the demo phase (Section 2).
- First-draft implementations that a human then reviews — especially useful for boilerplate around the OCR pipeline integration, WebSocket event wiring, and dashboard chart components.

**Where a human must review before merge, regardless of how confident the agent is:**
- Any code touching the **audit hash-chain** — a subtle bug here silently defeats the entire tamper-evidence guarantee.
- RBAC guard logic and geo-scoping enforcement — a scoping bug is a real data-exposure risk, not a cosmetic one.
- Auth/JWT/MFA implementation.
- The OCR extraction pipeline's accuracy-critical paths (the digit model integration, the figures-vs-words cross-check logic).
- Anything that changes flag thresholds, permissions, or the two-person approval flow itself.

**Practical setup:** keep NestJS's module boundaries clean and the data model/RBAC matrix well-documented (this document is that source of truth) — an agent working on one module doesn't need the whole system in context, and gives better output when it doesn't have to guess at conventions. Treat agent output on the "must review" list the same as a junior engineer's PR: useful first draft, never auto-merged.

---

## 10. Roadmap (phase-based, not calendar-based)

1. **Demo build** — Section 2 scope: web dashboard on synthetic/seeded data, simulated live feed. No mobile app, no real result sheets needed.
2. **Client review gate** — approval or redirection before further investment.
3. **MVP Phase A (Foundation)** — full PU/Ward/LGA register cross-checked against INEC data, full RBAC, voter/supporter/volunteer database. **Includes sourcing real EC8A(I) samples**, needed before the Flutter capture/OCR pipeline can be built.
4. **MVP Phase B (Day-to-day ops)** — dashboards, activity logging, sentiment intake, resource allocation heat map.
5. **MVP Phase C (Election-day critical path)** — Flutter app build (capture/OCR/offline queue) for **PU (EC8A(I)) and Ward (EC8B(I)) levels only**, the Ward Reconciliation Engine (Section 6), audit chain, and situation room desks including automated incident creation on a reconciliation flag. LGA/District-level capture (EC8C(I)/EC8D(I)) and full statistical anomaly detection/PVT methodology are noted as future extensions beyond this MVP, not built now.
6. **Hardening** — load test against a simulated 500-agent concurrent burst, full election-day rehearsal, NDPR compliance review.

Phase C should be feature-complete and stress-tested well before Phase C is actually needed — not finished at the last minute.

---

## 11. Open Questions

1. **Team/budget — decided:** just the two of you for now. Repo access via **GitHub collaborator mode** on a personal repo, not a GitHub Organization — an Org adds Teams/SSO/permission-tier overhead that isn't needed for two people, and the repo can migrate into an Org later without losing history if the team grows. Pair this with **branch protection on `main`** (require a PR + at least one review before merge) — this is what actually enforces the Section 9 rule that agent-generated code on the "must review" list never gets auto-merged, rather than relying on discipline alone.
2. **Data sourcing** — who provides the INEC polling-unit register and voter data, and in what format?
3. **Connectivity** — realistic mobile signal coverage for PU agents across the 5 LGAs (device access is settled; this is purely about network reliability).
4. **EC8A(I) samples** — no longer blocking the demo, but still needed before the Flutter OCR pipeline can be built in MVP Phase A/C — worth starting that sourcing process in parallel with the demo build so it's not a bottleneck later.

---

## 12. Immediate Next Step

Start the demo build now: seed realistic synthetic data across all 5 LGAs, wire up the live dashboard (bar/pie/map/ranked table/narrative) on Next.js + Socket.io, and build the simulated live-feed script that drip-feeds synthetic results in to make it feel like election night. This is buildable immediately with no external dependencies, and it's the fastest path to a client-approved green light for the rest of the build.
