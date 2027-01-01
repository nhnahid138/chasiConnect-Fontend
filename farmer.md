# Member 2: Farmer Feature Plan

## Role and ownership

I am Member 2, responsible for the Farmer feature area. I own Farmer profile, Farmer-owned projects, project updates, harvests, Farmer project investor views, the Farmer dashboard, and the shared project and farmer discovery pages assigned to Member 2.

I will work only on Member 2 routes and components. `/admin/farmers` and `/admin/projects` are Admin routes owned by Member 1 under the repository role rules. Farmer verification and project approval are dependencies: Member 1 implements those Admin actions, while this plan records the required API behavior and end-to-end handoff.

## Feature list

1. Create, view and update the signed-in Farmer profile.
2. Show the profile verification status returned by the API.
3. Provide paginated Farmer list and detail pages for Admin and Landowner users.
4. Create a project on available land, list the current Farmer's projects, and edit or delete only eligible pending projects.
5. Explore projects with server-backed search, status filter and pagination; show project funding progress from API values.
6. Support the Admin workflow contract for approve, reject and assigning land to eligible legacy projects. Member 1 owns the Admin UI/routes.
7. Add, edit, list and delete project milestone updates.
8. Add, list, edit and delete harvest records and show the API-provided harvest summary.
9. Show investor count, confirmed funding and investment rows for a Farmer-owned project.
10. Build the Farmer dashboard from returned project, update, harvest and hiring-request data. Do not invent metrics or chart series.

## Page plan

All private data must be requested without shared caching. Use Server Components by default, client components for forms and interactive filters, and the shared `AppShell`, `PageHeader` and controls from `components/ui.tsx`. Every data page needs Loading, Empty and ErrorState; show success feedback after mutations. Use `Badge` for statuses and `ConfirmModal` for deletion. Layout must work from 360px to desktop.

| # | Route | Access and content | API | Rendering |
|---|---|---|---|---|
| 1 | `/farmer/dashboard` | Farmer. Real project/funding/hiring/harvest overview, expense and status views only when source data supports them, recent activity and a featured project. | `GET /projects/my`; `GET /hiring-requests`; for selected/featured projects, `GET /projects/:id/updates` and `GET /projects/:id/harvest-summary` | Server page with Suspense; client chart/filter pieces only. Confirm response fields before choosing dashboard metrics. |
| 2 | `/farmer/profile/new` | Farmer. Create profile with `experience_years` (integer >= 0), `specialization` (max 100), `address` (3–300), and optional `bio` (max 300). | `POST /farmer-profiles` | Server page shell; client form. |
| 3 | `/farmer/profile` | Farmer. View profile and verification badge; edit own profile. | `GET /farmer-profiles/me`; `PATCH /farmer-profiles/:id` | SSR profile; client edit form. |
| 4 | `/farmers` | Admin and Landowner. Paginated Farmer cards/table with specialization, experience, address and verification status. | `GET /farmer-profiles?page=&limit=` | SSR list; client pagination/search only when supported by the endpoint. |
| 5 | `/farmers/[id]` | Admin and Landowner. Show full Farmer profile. Landowner's Hire action links to Member 4's hiring form with the Farmer profile ID. | `GET /farmer-profiles/:id` | SSR detail; link to `/landowner/hiring/new?farmerId=` is a Member 4 dependency and must be confirmed against their route. |
| 6 | `/admin/farmers` | Admin-owned dependency, not implemented by Member 2. Verification table with verify/reject actions and confirmation. | `GET /farmer-profiles`; `PATCH /farmer-profiles/:id/verify` with `{status:"verified"|"rejected"}` | Member 1 owns the Admin page and mutation UI. |
| 7 | `/farmer/projects` | Farmer. Current projects with title, crop, funding, dates and returned status; view any project; edit/delete only while pending. | `GET /projects/my`; `GET /projects/:id`; `DELETE /projects/:id` | SSR list; client delete confirmation and feedback. |
| 8 | `/farmer/projects/new` | Farmer. Select required available land; optional title; crop, description (1–100), positive required funding, start/end dates (`start_date <= end_date`). Explain profile prerequisite when profile is missing. | `GET /lands?availability_status=available&page=&limit=`; `POST /projects` | Server page shell; client form. Land API belongs to Member 4. |
| 9 | `/farmer/projects/[id]/edit` | Owning Farmer. Edit pending project fields; land cannot be changed. | `GET /projects/:id`; `PATCH /projects/:id` | SSR project data; client form. |
| 10 | `/farmer/projects/[id]` | Owning Farmer. Manage project details, updates, harvests and investor summary. | `GET /projects/:id`; `GET /projects/:id/updates`; `GET /harvests/projects/:projectId`; `GET /projects/:id/harvest-summary`; `GET /projects/:id/investments` | SSR + Suspense; client tabs and mutation forms. |
| 11 | `/farmer/harvests` | Farmer. Choose a project; list newest harvests; show API summary; add/edit/delete harvests. Create fields: `project_id`, `quantity`, `unit`, `sold_quantity`, `selling_price_per_unit`, `harvest_date`, optional `description`; sold quantity cannot exceed quantity. | `GET /projects/my`; `GET /harvests/projects/:projectId`; `GET /projects/:id/harvest-summary`; `POST /harvests`; `PATCH /harvests/:id`; `DELETE /harvests/:id` | SSR initial data; client project selector and forms. |
| 12 | `/farmer/investors` | Farmer. Select an owned project; show investor count, confirmed funding and returned investment rows. | `GET /projects/my`; `GET /projects/:id/investments` | SSR list/detail data with Suspense; client project selector. |
| 13 | `/projects` | Authenticated roles. Explore projects with debounced search, status filter, pagination and API funding progress. Investor responses are restricted by backend to approved/active projects. | `GET /projects?status=&search=&page=&limit=` | SSR + Suspense for initial results; client search/filter controls. |
| 14 | `/projects/[id]` | Authenticated roles. Project info, `funded_amount`, `funding_percentage`, timeline, harvest summary and report link. Reserve a slot for Member 3's `InvestPanel`. | `GET /projects/:id`; `GET /projects/:id/updates`; `GET /projects/:id/harvest-summary` | SSR + Suspense; Member 3 provides the investor panel. |
| 15 | `/admin/projects` | Admin-owned dependency, not implemented by Member 2. Filter, approve/reject with confirmation, and assign available land to eligible legacy projects. | `GET /projects`; `PATCH /projects/:id/approve`; `PATCH /projects/:id/reject`; `PATCH /projects/:id/assign-land` with `{land_id}`; `GET /lands` | Member 1 owns the Admin page and mutation UI. |

### API contract notes

- Base URL is `NEXT_PUBLIC_API_URL=https://cashiapi.thepixtech.com/api`; do not append `/api` a second time.
- Protected requests use the session's HttpOnly access-token cookie and `Authorization: Bearer <token>` on the server/proxy. Do not expose the token to browser JavaScript. On `401`, route the user to `/login`; show a permission error on `403`.
- API responses use `{success,message,data}` and may include `meta` for pagination. Some endpoints return arrays or domain-specific objects. Handle the actual endpoint shape instead of assuming a common list wrapper.
- Farmer profile ID is not the user ID. Use the ID returned by the profile API for profile routes and hiring links.
- Project create body is `{land_id,title?,crop_name,description,required_funding,start_date,end_date}`. New projects require available land and an existing Farmer profile; they start pending and reserve the land. Project edits are pending-only and cannot change `land_id`.
- Project statuses come from the backend. Do not treat a pending project as approved/active. Approval/rejection affects land availability.
- Project update create body is `{project_id,progress_percentage,milestone,description,expense_amount,update_date}`; progress must be 0–100.
- Harvest create body is `{project_id,quantity,unit,sold_quantity,selling_price_per_unit,harvest_date,description?}`; service rejects `sold_quantity > quantity`.
- Investor totals in `GET /projects/:id/investments` count confirmed/completed funding. Pending investment rows may still appear in the list.
- The backend guide does not fully spell out every list, update or harvest-summary response field. Confirm actual DTO/response fields in Swagger or backend source before rendering those fields. Do not infer chart values, activity records, or financial metrics from labels alone.

## User journeys and handoffs

### 1. Farmer profile and verification

1. Farmer registers and logs in (Member 1 auth/shared base).
2. Farmer creates the profile at `/farmer/profile/new`.
3. Farmer can view and update their profile at `/farmer/profile`.
4. Member 1's Admin opens `/admin/farmers`, reviews the profile and marks it verified or rejected.
5. Farmer sees the returned verification status. A project create attempt before a profile exists must show the backend error clearly; a rejected/unverified profile must not be presented as approved.

### 2. Project creation and approval

1. Farmer browses available land (Member 4 owns the land data/list page and endpoint integration).
2. Farmer submits a project with selected `land_id`, crop details, funding and dates.
3. Backend creates a pending project and reserves selected land.
4. Farmer views or edits the project while pending; deletion is available only while pending and only if the backend permits deletion.
5. Member 1's Admin reviews `/admin/projects` and approves or rejects. For an eligible legacy project without land, Admin can assign available land.
6. Farmer sees the API-returned status and current funding progress. Approval/rejection changes land availability according to backend behavior.

### 3. Project updates and investor visibility

1. Farmer opens an owned project and posts a dated milestone update with progress and expense amount.
2. Farmer can edit/delete only updates belonging to an owned project.
3. Authenticated project viewers see the timeline on `/projects/[id]`.
4. Investor uses Member 3's InvestPanel on the shared detail page; Member 3 owns investment submission.
5. Farmer opens `/farmer/investors` or the project's investor tab to see investor count, confirmed funding and returned investment rows.

### 4. Harvest recording

1. Farmer selects an owned project and records quantity, unit, sold quantity, price and date.
2. Backend rejects sold quantity greater than total quantity; show that field/business error next to the form.
3. Farmer edits or deletes an eligible owned harvest.
4. Farmer and authenticated project viewers see the returned harvest summary and newest-first harvest records.
5. Any return distribution/payment step belongs to Admin and Investor features, not the Farmer UI.

### 5. Farmer discovery and hiring handoff

1. Admin or Landowner browses `/farmers` and opens `/farmers/[id]`.
2. Landowner selects Hire; Member 4 owns the hiring request form and `/landowner/hiring/new?farmerId=` route contract.
3. Member 4's hiring request is then visible in the Farmer's `/farmer/hiring` inbox. Member 4 owns that page and the accept/reject workflow.

### 6. Shared project exploration

1. An authenticated user opens `/projects` and filters/searches/paginates using backend-supported query params.
2. Investor gets only approved/active projects from the API, regardless of a requested alternate status.
3. User opens `/projects/[id]` to see API funding progress, updates and harvest summary.
4. Member 3 supplies the InvestPanel; Member 1 owns the shared report workflow at `/reports`.

## Build checklist (in order)

### Setup and dependencies

- [x] Confirm the working branch is the Farmer branch; do not push directly to `main`.
- [x] Read `AGENTS.md`, `design/DESIGN.md`, inspect `design/reference.png`, and read `components/ui.tsx`, `lib/nav.ts` and relevant `backend.md` sections before each UI area.
- [x] Confirm Member 1's shared base is available: `lib/api.ts` (or agreed equivalent), auth/session handling, protected route behavior, shared shell and established error handling. Pull/reuse it before implementing private pages.
- [x] When the shared base was missing, report the blocker and wait for the user's direction; then create the authorized base without a competing API/auth layer.
- [x] Confirm Member 4's available-land query for the project create page.
- [ ] Confirm Member 4's hiring-form route and Member 3's `InvestPanel` contract.
- [x] Confirm Farmer profile fields/response and project list/create fields from backend source before defining their page types.
- [ ] Confirm project update, harvest summary, hiring and investor response fields from backend source before defining those types or dashboard metrics.
- [ ] Create shared Farmer feature types only from verified DTO/response fields; keep client/server request handling uncached for private data.

### Farmer-owned and shared pages

- [x] Build `/farmer/profile/new` and validate exact DTO constraints. Live authenticated API verification is pending a Farmer session.
- [x] Build `/farmer/profile` with profile fetch, update flow and verification badge. Live authenticated API verification is pending a Farmer session.
- [x] Build `/farmer/projects` with returned status, view links and pending-only edit/delete actions. Live authenticated API verification is pending a Farmer session.
- [x] Build `/farmer/projects/new` with available-land selection, date/funding/description validation and missing-profile state. Live authenticated API verification is pending a Farmer session.
- [x] Build `/farmer/projects/[id]/edit` with pending-only edit behavior and no land reassignment field. Live authenticated API verification is pending a Farmer session.
- [ ] Build `/farmer/projects/[id]` with project data, updates, harvests and investor summary tabs.
- [ ] Build project update add/edit/delete flows with ownership, DTO validation, confirmation and success/error states.
- [ ] Build harvest list/form/edit/delete flows, sold-quantity validation and harvest summary.
- [ ] Build `/farmer/investors` with project selector and confirmed funding/investor data.
- [ ] Build `/farmers` and `/farmers/[id]`; link hiring action to Member 4's confirmed route.
- [ ] Build shared `/projects` search/filter/pagination and `/projects/[id]` detail; integrate Member 3's InvestPanel when supplied.
- [ ] Build `/farmer/dashboard` after verifying available response fields; calculate only from real data and omit unsupported charts/activity rather than fabricate them.
- [ ] Coordinate Member 1's `/admin/farmers` verification and `/admin/projects` approval/assign-land pages; do not edit those routes as Member 2.
- [ ] Coordinate Member 4's `/farmer/hiring` inbox and Member 1's `/reports` link.

### Per-page completion gate

- [ ] Visually confirm AppShell > PageHeader > content and responsive layout at 360px; shared controls, Badge, ConfirmModal and Loading/Empty/Error/Success states are implemented on the completed pages.
- [x] Confirm field validation matches the verified backend DTOs and save buttons disable while a request is pending.
- [x] Confirm 400/409 messages are readable; 401 redirects and API errors/404 empty states are handled in the completed pages.
- [ ] Run the project's type check and lint after each page, then exercise success and failure cases against the real API when test accounts/data are available.
- [x] Tick each completed page in this checklist, report changed routes and how to review them, then wait for the user's “next” before starting another page.

### Current progress

- Shared base is implemented in `lib/api.ts`, `lib/auth.ts`, `proxy.ts`, and the `/api/backend` route handler. Typecheck passes. Full lint is blocked by the existing `components/ui.tsx` DonutChart mutation error; targeted lint for the shared base and completed Farmer page passes with only existing font/image warnings.
- `/farmer/profile/new` is implemented with DTO-aligned client validation and API submission. A live create request has not been sent because this workspace does not have a Farmer session/test account available.
- `/farmer/profile` is implemented with the backend-confirmed `verification_status` field, profile edit flow, 404 empty state and load/error states. Typecheck and targeted lint pass; live fetch/update verification is pending a Farmer session.
- `/farmer/projects` is implemented from the backend-confirmed project entity and `GET /projects/my` response. It labels `required_funding` as the funding target, gates edit/delete on `pending`, and confirms deletion. Typecheck and targeted lint pass; live API verification is pending a Farmer session.
- `/farmer/projects/new` is implemented from the backend project DTO and land entity/service. It loads available lands, validates all submitted fields and date order, and handles unavailable-land/profile API errors. Typecheck and targeted lint pass; live API verification is pending a Farmer session.
- `/farmer/projects/[id]/edit` is implemented using the backend-confirmed `GET /projects/my` ownership scope and partial update DTO. The editor omits `land_id`, only renders for pending projects, and handles inline/API errors. Typecheck and targeted lint pass; live API verification is pending a Farmer session.

## Dependencies on other members

| Member | Dependency |
|---|---|
| Member 1 (Admin/shared base) | Shared API/auth/session/protection layer and base shell must be ready first. Owns `/admin/farmers` verification, `/admin/projects` approvals/land assignment, and `/reports`. |
| Member 3 (Investor) | Supplies `InvestPanel` for `/projects/[id]`; owns investment submission and investor pages. Farmer pages only display the allowed project investor summary. |
| Member 4 (Landowner) | Owns `/lands` and land details used to select available `land_id`; owns land images, `/farmer/hiring`, and hiring form/route used by the Hire action from `/farmers/[id]`. |

## Test cases and report notes

These are planned checks; do not use fake API records as product data.

| Area | Success cases | Failure/permission cases |
|---|---|---|
| Farmer profile | Create valid profile; fetch own profile; update allowed fields; show API verification status. | Missing/invalid field; duplicate profile; unauthenticated 401; wrong-role 403; rejected/verified values not user-editable. |
| Farmer list/details | Admin and Landowner load paginated list and profile detail. | Farmer/Investor cannot use Admin/Landowner-only list/detail API; out-of-range or missing profile; API error. |
| Project create | Create with available land, positive funding and valid dates; show returned pending status. | Missing profile; unavailable/missing land; description >100 or empty; funding <=0; start after end; 401/403/409. |
| Project edit/delete | Owner edits pending project; owner deletes eligible pending project after confirmation. | Non-owner; edit/delete non-pending project; related rows block deletion; Cancel in ConfirmModal makes no request. |
| Project browse/detail | Search/filter/paginate; detail shows returned funded amount and percentage; Investor receives approved/active results. | 401; missing project 404; API failure; do not display stale private data across users. |
| Admin handoff | Admin verifies/rejects Farmer; approves/rejects project; assigns available land only to eligible legacy project. | Non-Admin 403; invalid transition/land; duplicate or blocked action; cancellation does not mutate data. Member 1 reports results for Admin-owned pages. |
| Project updates | Owner adds valid 0–100 progress update; edits/deletes owned update. | Progress outside range; missing required milestone/update fields; non-owner 403; 400/409; retry/error feedback. |
| Harvests | Add valid harvest; list newest-first; edit/delete own record; summary matches API. | `sold_quantity > quantity`; invalid numeric/date/unit data; non-owner 403; missing project 404; do not calculate unavailable totals locally. |
| Project investors | Owner sees investor count, confirmed total and rows for own project. | Non-owner receives 403; pending investments are not included in confirmed funding total; empty investor list state. |
| Dashboard | Derive project counts/funding/harvest/hiring views from verified endpoint data; show empty and loading states. | Endpoint unavailable/partial data; avoid sample values, fabricated chart time-series, or guessed activity entries; show retryable error. |
| Cross-member handoff | Landowner Hire action opens agreed Member 4 route with farmer profile ID; project detail mounts Member 3 panel; report link opens Member 1 route. | Missing dependent route/component is recorded as a blocker; do not ship dead links or substitute undocumented routes. |

For each report, record route, role/account used, API endpoint and result, validation/error case, viewport, and any dependency/blocker. Never include access tokens, passwords or personal data in screenshots/logs.
