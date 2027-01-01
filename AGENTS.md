# ChasiConnect front end: rules for every AI agent

Next.js (App Router, TypeScript, Tailwind CSS v4) front end for an existing NestJS API.
Four people build it. It must look like ONE app.

## Before writing any UI
1. Read `design/DESIGN.md` and look at `design/reference.png`.
2. Read `components/ui.tsx` and `lib/nav.ts`.

## Rules
- Build pages only from `components/ui.tsx`. Page files may use Tailwind for layout only (grid, flex, gap, width, col-span).
- No new colors, hex values, shadows, radius values, fonts, UI libraries or icon sets (icons: lucide-react).
- Do not edit `app/globals.css`, `components/ui.tsx`, `lib/nav.ts` or `design/`. If something is missing, stop and tell the user so the team can add it once.
- Every page: AppShell > PageHeader > content.
- Every data page has Loading, Empty and ErrorState. Forms show field errors and server 400/409 errors, and disable submit while sending.
- Destructive actions use ConfirmModal. Status text uses Badge.
- Works from 360px to desktop.
- Do not invent API fields. If a DTO or response is not given, ask.
- Server components by default; "use client" only where needed. Never cache one user's private data for others.
- Stay inside your own role's routes. No Docker.


## Backend
- Read `backend.md` (project root) for endpoints, bodies and permissions. It wins for API behaviour.
- For colors, fonts and sizes, `design/` wins over `backend.md`.
- API base URL: `NEXT_PUBLIC_API_URL=https://cashiapi.thepixtech.com/api` (do not add `/api` again).

## Team
Ask the user which member they are if they have not said.

| Member | Owns | Pages | Role file |
|---|---|---|---|
| 1 Admin | Auth, account, users, roles, reports, logs, admin dashboard, shared base | 18 | admin.md |
| 2 Farmer | Farmer profile, projects, updates, harvests | 15 | farmer.md |
| 3 Investor | Investor profile, investments, payments, returns | 15 | investor.md |
| 4 Landowner | Landowner profile, lands, land images, hiring | 14 | landowner.md |

Member 1 builds the shared base and pushes first. The others pull before starting.

## Shared pages
| Route | Built by | Note |
|---|---|---|
| /projects, /projects/[id] | Member 2 | Member 3 provides the InvestPanel component |
| /lands, /lands/[id] | Member 4 | Member 2's create-project flow uses this land data |
| /farmers, /farmers/[id] | Member 2 | Hire button opens Member 4's form |
| /farmer/hiring | Member 4 | Opened from the Farmer sidebar |
| /reports | Member 1 | Everyone links to it |

## User workflow (end to end)
1. Register and log in.
2. Create a profile (Farmer, Investor, Landowner).
3. Admin verifies the farmer.
4. Landowner adds land and photos.
5. Farmer creates a project.
6. Admin approves it.
7. Investor invests and submits payment.
8. Admin marks the payment successful.
9. Farmer adds updates and harvests.
10. Admin distributes returns and marks them paid.
11. Investor views returns.

## Git
Each member works on their own branch and opens a pull request when a page is finished. Never push directly to main.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
