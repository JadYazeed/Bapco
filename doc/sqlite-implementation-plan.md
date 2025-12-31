# SQLite Implementation Plan (OSOS QHSE)

## 1) Current state (what exists today)

- **UI/Modules (components/)**
  - **BBSM**: observations + action items
  - **EPTW**: permits + isolations + JSA/RAMS + SIMOPS + competencies
  - **CERP**: emergency scenarios + incidents + drills + response plans
  - **OHIH**: health risk assessments + medical surveillance + exposure monitoring
  - **RTSB**: safety critical equipment + safety barriers + risk register
  - **PSDS**: products + safety data sheets + regulatory compliance
  - **PSSR**: PSSRs + templates
  - **Reports**: reports + templates
  - **Audit / CAPA / Environment / Risk / Settings**: dashboards exist; persistence not yet modeled in mock-data

- **Data source today**
  - Most screens pull from **`lib/mock-data/*.ts`** arrays.
  - There is also **`scripts/eptw-seed-data-v1.sql`**, which appears to target Postgres-style functions/types (e.g., `gen_random_uuid()`, `JSONB`). We will **not** execute this as-is for SQLite; it’s useful as a reference for required EPTW entities/fields.

## 2) Proposed DB approach

- **Database**: SQLite (file-based) for local/dev.
- **ORM**: Prisma (SQLite + migrations).
- **App architecture**
  - Create a DB layer (Prisma client) in `lib/db`.
  - Create **server-side data access functions** per module.
  - Expose data to the UI via **Next.js Route Handlers** (`app/api/...`) or via Server Components.
  - Keep UI components mostly unchanged initially by matching the mock-data shape.

## 2.1) Implementation notes (decisions made)

- Prisma **v6** is used to avoid native driver adapter requirements that caused install/build issues on this machine.
- SQLite database file path: `file:./dev.db` (configured in `prisma/schema.prisma`).
- Implemented initial endpoints under `app/api/bbsm/...`.

### 2.1.1) BBSM (Option A) progress notes

- BBSM Observations UI is connected to SQLite/Prisma APIs (no Supabase dependency for observations list/create/edit/delete).
- Observation View/Edit are implemented as dedicated pages (not dialogs):
  - `/bbsm/observations/[id]`
  - `/bbsm/observations/[id]/edit`

## 2.2) BBSM client requirements (from `doc/requirements/bbsm.csv`)

### Must-have (FRS-BBSM)

- **Role-based access**: multiple access levels (IT admin, business admin, observer, facilitator, data entry technician). (FRS-BBSM-002)
- **Search + filtering** for observations by employee, location, risk, and submission fields. (FRS-BBSM-005)
- **Import/Export** via Excel/CSV. (FRS-BBSM-006)
- **Reporting** export to PDF/Word/Excel and printable tabular format. (FRS-BBSM-007, FRS-BBSM-008)
- **Spelling support** for text entry. (FRS-BBSM-009)
- **Alerts/notifications** targeted to specific parties (email/SMS) including escalation on risk and action assignments. (FRS-BBSM-010, FRS-BBSM-038, FRS-BBSM-039, FRS-BBSM-032)
- **Track lifecycle/closure** of observations and action items. (FRS-BBSM-013, FRS-BBSM-042)
- **Safe + At-Risk behaviors** (behavior, condition, procedure), for plant + office. (FRS-BBSM-014)
- **Configurable templates/forms** per functional location and configurable fields/variables (dropdowns). (FRS-BBSM-015, FRS-BBSM-026, FRS-BBSM-027)
- **Categorization** on predefined categories. (FRS-BBSM-016)
- **Geo location** capture for each observation. (FRS-BBSM-019, FRS-BBSM-047)
- **Configurable dashboards** with charts/figures + filtering. (FRS-BBSM-020, FRS-BBSM-034, FRS-BBSM-035)
- **Attachments** (photos, videos, Word/Excel/PDF, etc.). (FRS-BBSM-023, FRS-BBSM-045)
- **Tooltips/hints** for field requirements. (FRS-BBSM-025)

### Optional / desirable

- **Sentiment analysis** of comments (positive/negative/neutral) for coaching opportunities. (FRS-BBSM-031)
- **Multi-action item option** (raise CAPA/SWA/Email/Issue Tracking from one form). (FRS-BBSM-041)
- **Incidents/Near Miss** capability inside BBS module (with exposure, action items, notes). (FRS-BBSM-043)

### Integration requirements (future)

- HRMS org hierarchy mapping (department). (FRS-BBSM-021)
- CAPA / MOC / PTW integration. (FRS-BBSM-048, FRS-BBSM-049, FRS-BBSM-050)
- SSO integration. (FRS-BBSM-051)
- Rincon data migration + integration. (FRS-BBSM-004, FRS-BBSM-052)
- XHQ integration. (FRS-BBSM-053)

## 3) Staged delivery plan (by module)

### Stage 0 — Foundation (baseline)
- Decide ORM (Prisma) and DB file location.
- Add `.env` `DATABASE_URL="file:./dev.db"`.
- Add initial Prisma schema + migration.
- Add seed script to load baseline demo data.

### Stage 1 — BBSM (Observations + Action Items)
- Entities
  - `bbsm_observations`
  - `bbsm_action_items` (FK to observation)
- Endpoints
  - `GET /api/bbsm/observations` (supports pagination via `page` + `pageSize`, returns `{ data, totalCount }`)
  - `POST /api/bbsm/observations`
  - `GET/PUT/DELETE /api/bbsm/observations/[id]`
  - `GET/POST /api/bbsm/action-items`
  - `GET/PUT/DELETE /api/bbsm/action-items/[id]`
- UI integration
  - Replace imports from `lib/mock-data/observations` with API calls.
  - View/Edit use pages:
    - `/bbsm/observations/[id]`
    - `/bbsm/observations/[id]/edit`

### Stage 2 — EPTW (Permits core)
- Start with the minimal set to support list/detail
  - `eptw_permits`
  - `eptw_isolations` / `eptw_isolation_points`
- Follow-up sub-stages
  - 2.1: `eptw_jsa_rams`
  - 2.2: `eptw_simops`
  - 2.3: `eptw_user_competencies`
- Endpoints grouped under `/api/eptw/...`

### Stage 3 — CERP (Scenarios + Incidents + Drills + Plans)
- Entities
  - `cerp_emergency_scenarios`
  - `cerp_incidents`
  - `cerp_drills`
  - `cerp_response_plans`
- Endpoints under `/api/cerp/...`

### Stage 4 — OHIH
- Entities
  - `ohih_health_risk_assessments`
  - `ohih_medical_surveillance`
  - `ohih_exposure_monitoring`
- Endpoints under `/api/ohih/...`

### Stage 5 — RTSB
- Entities
  - `rtsb_safety_critical_equipment`
  - `rtsb_safety_barriers`
  - `rtsb_risk_register`
- Endpoints under `/api/rtsb/...`

### Stage 6 — PSDS
- Entities
  - `psds_products`
  - `psds_safety_data_sheets`
  - `psds_regulatory_compliance`
- Endpoints under `/api/psds/...`

### Stage 7 — PSSR + Reports
- Entities
  - `pssr`
  - `pssr_templates`
  - `reports`
  - `report_templates`

### Stage 8 — Cross-cutting + hardening
- Add pagination + filtering (date ranges, status, risk level).
- Add validation (Zod) on API routes.
- Add audit fields consistency (`created_at`, `updated_at`).
- Add basic auth/users if needed later.

## 4) Data model inventory (from current mock data)

- **BBSM**
  - Observation fields: `observation_number`, `date`, `time`, `location`, `department`, `observer_name`, `observer_role`, `category`, `type`, `behavior_type`, `description`, `immediate_action`, `status`, `severity`, `created_at`, `updated_at`
  - Action item fields: `observation_id`, `title`, `description`, `assigned_to`, `due_date`, `status`, `priority`, `created_at`, `completed_at?`

- **EPTW**
  - Permit fields: `permit_number`, `permit_type`, `work_title`, `work_description`, `location`, `department`, `requestor_name`, `requestor_company`, `planned_start_date`, `planned_end_date`, `status`, `risk_level`, timestamps
  - Isolation fields: `permit_id`, `equipment_tag`, `isolation_type`, `status`, timestamps
  - Extended entities (later stages): JSA/RAMS, SIMOPS, Competencies

- **CERP**
  - Emergency scenario fields: `scenario_name`, `scenario_type`, `severity`, `probability`, `risk_level`, `description`, `affected_areas[]`, `required_resources[]`, `response_time`, `evacuation_required`, `status`, dates
  - Incident fields: `incident_number`, `incident_type`, `severity`, `date_time`, `location`, `description`, `immediate_actions`, `injuries`, `fatalities`, `environmental_impact`, `status`, `reported_by`, `investigated_by`, dates
  - Drill fields: `drill_name`, `drill_type`, `scheduled_date`, `duration`, `location`, `scenario`, `participants`, `objectives[]`, `status`, `coordinator`, dates
  - Response plan fields: `plan_name`, `plan_type`, `version`, `effective_date`, `review_date`, `status`, `owner`, `description`, `key_contacts[]`, dates

- **OHIH**
  - HRA fields: `assessment_id`, `assessment_type`, `location`, `date_conducted`, `conducted_by`, `risk_level`, `findings`, `recommendations[]`, `status`, `due_date`, dates
  - Medical surveillance: `employee_id`, `employee_name`, `surveillance_type`, `last_exam_date`, `next_exam_date`, `exam_result`, `restrictions`, `status`, dates
  - Exposure monitoring: `monitoring_id`, `substance`, `location`, `monitoring_date`, `sample_type`, `result`, `exposure_limit`, `compliance_status`, `action_required`, dates

- **RTSB**
  - SCE fields: `equipment_tag`, `equipment_name`, `equipment_type`, `location`, `criticality`, `performance_standard`, `set_pressure`, `last_test_date`, `next_test_date`, `test_frequency`, `status`, `condition`, dates
  - Barrier fields: `barrier_id`, `barrier_name`, `barrier_type`, `threat`, `consequence`, `barrier_elements[]`, `performance_standard`, `effectiveness`, `status`, `last_verification`, `next_verification`, dates
  - Risk register: `risk_id`, `risk_description`, `hazard_category`, `threat`, `consequence`, `likelihood`, `consequence_severity`, `risk_level`, `existing_barriers[]`, `additional_controls_required`, `risk_owner`, `status`, `target_closure`, dates

- **PSDS**
  - Product fields: `product_code`, `product_name`, `product_category`, `cas_number`, `un_number`, `hazard_class`, `status`, `annual_volume`, `markets[]`, `regulatory_status`, `last_review_date`, `next_review_date`, dates
  - SDS fields: `product_id`, `product_name`, `sds_version`, `issue_date`, `revision_date`, `language`, `region`, `status`, `ghs_classification[]`, dates
  - Regulatory compliance: `product_id`, `product_name`, `regulation`, `jurisdiction`, `compliance_status`, `last_assessment_date`, `next_assessment_date`, `requirements[]`, dates

- **PSSR**
  - PSSR fields: `pssr_number`, `project_name`, `facility`, `unit`, `pssr_type`, `status`, `completion_percentage`, `start_date`, `target_completion`, `pssr_leader`, `team_members[]`, `total_items`, `completed_items`, `open_items`, `critical_items`, dates
  - Template fields: `template_name`, `template_type`, `description`, `total_checklist_items`, `categories[]`, `usage_count`, `last_used`, dates

- **Reports**
  - Report fields: `report_name`, `report_type`, `period`, `generated_date`, `generated_by`, `status`, `file_size`, `format`, `description`, dates
  - Template fields: `template_name`, `template_type`, `description`, `sections[]`, `usage_count`, `last_used`, dates

## 5) TODO checklist (keep this updated during implementation)

### Stage 0 — Foundation
- [x] Choose ORM (Prisma) and confirm approach
- [x] Add SQLite file path convention (`file:./dev.db`)
- [x] Add Prisma + init schema (`prisma/schema.prisma`)
- [x] Add `lib/db` Prisma client (`lib/db/prisma.ts`)
- [x] Add first migration (`npm run db:migrate`)
- [x] Add seed script for Stage 1 data (`prisma/seed.js`)

### Stage 1 — BBSM
- [x] Define Prisma models for `Observation` + `ActionItem` (BbsmObservation, BbsmActionItem)
- [x] Create `/api/bbsm/observations` routes
- [x] Create `/api/bbsm/action-items` routes
- [x] Replace BBSM Observations UI data reads/writes -> API (Option A)
- [~] Add filtering/pagination for observations and action items (observations list pagination implemented; server-side filtering + action item pagination pending)
- [ ] Add validation (Zod) in BBSM routes
- [ ] Add RBAC model + enforcement for roles (IT admin/business admin/observer/facilitator/data entry)
- [ ] Add observation templates/forms per location + configurable fields/variables
- [ ] Add attachments model + upload handling for observations
- [ ] Add geo-location fields (lat/long) + capture in submission
- [ ] Add notifications system (email first; SMS later)
- [ ] Add reporting export (PDF first) + printable tabular reports
- [ ] Add import/export (CSV first)
- [ ] Add spell-check support approach (browser-based + optional server-side)

### Stage 2 — EPTW
- [ ] Define Prisma models for permits + isolations
- [ ] Create `/api/eptw/...` routes
- [ ] Integrate EPTW UI

### Stage 3 — CERP
- [ ] Schema + API + UI integration

### Stage 4 — OHIH
- [ ] Schema + API + UI integration

### Stage 5 — RTSB
- [ ] Schema + API + UI integration

### Stage 6 — PSDS
- [ ] Schema + API + UI integration

### Stage 7 — PSSR + Reports
- [ ] Schema + API + UI integration

### Stage 8 — Hardening
- [ ] Filtering/pagination
- [ ] Validation
- [ ] Error handling + empty states
- [ ] Basic auth (if requested)
