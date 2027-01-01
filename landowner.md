# ChasiConnect Front End: Landowner Module
## Analysis and Implementation Plan (Member 4)

## Abstract
This document specifies the Landowner module of ChasiConnect, a web platform that connects farmers, investors and landowners under the supervision of an administrator. The module covers landowner profiles, land listings, land photographs and the hiring of farmers. It defines the scope, requirements, interface design, business rules, development plan and test strategy for a front end built with Next.js on top of an existing NestJS REST API.

## 1. Introduction
### 1.1 Background
Landowners need a structured way to list agricultural land, make it available for farming projects and engage farmers. The back end already provides these services. This module supplies the corresponding user interface.

### 1.2 Objectives
1. Enable a landowner to maintain a personal profile.
2. Enable a landowner to register, update and manage land and its photographs.
3. Enable farmers and administrators to search and inspect land.
4. Support the complete hiring cycle between landowner and farmer.
5. Present a summary of the landowner's activity on a dashboard.

### 1.3 Scope
**Included:** the 14 pages in Section 4, among them the shared routes `/lands` and `/lands/[id]` and the farmer-facing routes under `/farmer/hiring`.

**Excluded:** authentication and the shared base (Member 1), farmer profiles and farming projects (Member 2), and investment features (Member 3). Shared files (`components/ui.tsx`, `lib/*`, `app/globals.css`) are not modified by this member.

### 1.4 User roles
| Role | Use of this module |
|---|---|
| Landowner | Manages profile, land, photographs and hiring requests |
| Farmer | Browses available land; accepts or rejects hiring requests |
| Admin | Views landowner profiles and land |
| Investor | Views land details |

## 2. Requirements
### 2.1 Functional requirements
| ID | Requirement |
|---|---|
| FR1 | Create, view and update a landowner profile |
| FR2 | List landowner profiles (Admin) |
| FR3 | Add, list, search, view, update and delete land; change availability |
| FR4 | View the farming projects running on one's own land |
| FR5 | Upload, view, replace and delete land photographs |
| FR6 | Send, list, view, edit, cancel, complete and delete hiring requests |
| FR7 | Accept or reject a hiring request (Farmer) |
| FR8 | Display a landowner dashboard |

### 2.2 Non-functional requirements
| ID | Requirement |
|---|---|
| NFR1 | **Consistency:** use only the shared components and the design in `design/` |
| NFR2 | **Responsiveness:** usable from a width of 360 px upwards |
| NFR3 | **Security:** keep the access token in an HttpOnly cookie; never cache private data |
| NFR4 | **Usability:** provide loading, empty, error and success states |
| NFR5 | **Validation:** mirror the server rules and show errors beside each field |
| NFR6 | **Safety:** require confirmation before deletion or approval actions |

## 3. System context
The browser communicates with the Next.js application, which attaches the access token and forwards requests to the REST API at `https://cashiapi.thepixtech.com/api`. The token expires (15 minutes by default) and cannot be refreshed, so a `401` response returns the user to `/login`.

## 4. Interface design
Rendering strategy: private lists use server-side rendering (SSR) so that data stays current per user; detail pages and the dashboard use SSR with Suspense so that the page frame appears while data loads; forms and filters use client-side rendering (CSR) because they depend on user interaction.

| No. | Route | User | Content | Endpoints | Rendering |
|---|---|---|---|---|---|
| 1 | /landowner/dashboard | Landowner | Summary cards, charts, recent requests | GET /lands/my, /lands/:id/projects, /hiring-requests | SSR + Suspense |
| 2 | /landowner/profile/new | Landowner | Profile creation form | POST /landowner-profiles | CSR |
| 3 | /landowner/profile | Landowner | Details and edit form | GET /landowner-profiles/me; PATCH /landowner-profiles/:id | SSR, CSR form |
| 4 | /admin/landowners | Admin | Paginated table | GET /landowner-profiles | SSR |
| 5 | /lands | Farmer, Admin | Search, filters, land cards | GET /lands, /lands/:id/images | SSR, CSR filters |
| 6 | /lands/[id] | All | Details and gallery; Start project (Farmer) | GET /lands/:id, /lands/:id/images | SSR + Suspense |
| 7 | /landowner/lands | Landowner | Table, availability control, delete | GET /lands/my; PATCH /lands/:id/availability; DELETE /lands/:id | SSR, CSR actions |
| 8 | /landowner/lands/new | Landowner | Land creation form | POST /lands | CSR |
| 9 | /landowner/lands/[id] | Landowner | Details, editing, projects, photographs | GET, PATCH /lands/:id; GET /lands/:id/projects, /lands/:id/images; POST /land-images; PATCH, DELETE /land-images/:id | SSR + Suspense, CSR forms |
| 10 | /landowner/hiring | Landowner | Sent requests and actions | GET /hiring-requests; PATCH /hiring-requests/:id/cancel, /complete; DELETE /hiring-requests/:id | SSR, CSR actions |
| 11 | /landowner/hiring/new | Landowner | Request form | POST /hiring-requests | CSR |
| 12 | /landowner/hiring/[id] | Landowner | Details; edit while pending | GET, PATCH /hiring-requests/:id | SSR, CSR form |
| 13 | /farmer/hiring | Farmer | Received requests | GET /hiring-requests; PATCH /hiring-requests/:id/respond | SSR, CSR actions |
| 14 | /farmer/hiring/[id] | Farmer | Offer details and response | GET /hiring-requests/:id; PATCH /hiring-requests/:id/respond | SSR + Suspense |

## 5. Data validation rules
| Entity | Field | Rule |
|---|---|---|
| Profile | address | Required; at most 100 characters |
| Profile | occupation | Optional; at most 150 characters |
| Profile | bio | Optional; at most 500 characters |
| Land | land_name | Required; at most 150 characters |
| Land | location | Required; at most 255 characters |
| Land | soil_type | Required; at most 100 characters |
| Land | land_size | Greater than 0; at most 2 decimal places |
| Land | rental_price | 0 or greater; at most 2 decimal places |
| Land | size_unit | bigha, acre, decimal or katha |
| Land | description | Optional |
| Hiring | farmer_id, land_id | Required positive integers; fixed after creation |
| Hiring | job_title | Required; at most 150 characters |
| Hiring | description | Required |
| Hiring | proposed_salary | Greater than 0; at most 2 decimal places |
| Image | image | JPEG, PNG, WebP or GIF; at most 5 MB; at most 10 per land; sent as multipart with `land_id` |

## 6. Business rules
| ID | Rule |
|---|---|
| BR1 | A user without a profile receives `404` from `/landowner-profiles/me` and is directed to create one. |
| BR2 | Farmers receive only available land from `GET /lands`. |
| BR3 | Availability of `occupied` or `reserved` land cannot be changed (`400`). |
| BR4 | Land with a project, hiring request or photograph cannot be deleted (`400`). |
| BR5 | A hiring request requires the sender's own available land (`400`). |
| BR6 | A duplicate pending request for the same farmer and land is refused (`409`). |
| BR7 | Acceptance marks the land `occupied` and rejects other pending requests for it. |
| BR8 | Completion marks the land `available`. |
| BR9 | Editing and cancellation apply to pending requests; deletion to pending, cancelled or rejected ones; completion to accepted ones. |

## 7. User workflows
### 7.1 Land registration
The landowner registers and signs in, creates a profile, adds a land record and uploads photographs.

### 7.2 Land use in a farming project
A farmer selects available land and creates a project (Member 2). The administrator approves it. The landowner then sees the project on the land's page.

### 7.3 Hiring
The landowner selects a farmer and sends a request. The farmer accepts or rejects it. After an accepted job is finished, the landowner marks it complete.

```mermaid
stateDiagram-v2
    [*] --> pending: Landowner sends
    pending --> accepted: Farmer accepts
    pending --> rejected: Farmer rejects
    pending --> cancelled: Landowner cancels
    accepted --> completed: Landowner completes
```

## 8. Development methodology
Development is incremental. One page is built at a time, type-checked, linted, tested against the live API and reviewed before the next begins. Work is done on a separate branch and merged through pull requests.

### 8.1 Preconditions
- [ ] Shared base is available (API client, cookie proxy, route protection, `useAuth`, `useDebounce`, image host)
- [ ] The project builds successfully (`lucide-react` installed)
- [ ] Working branch and `.env.local` are prepared
- [ ] Landowner and Farmer test accounts exist, the latter with a profile

### 8.2 Build order
| Stage | Pages | Purpose | Done |
|---|---|---|---|
| 1 | 2, 3 | Profile, required by all later actions | [ ] |
| 2 | 8, 7, 9 | Land management and photographs | [ ] |
| 3 | 6, 5 | Land viewing and search | [ ] |
| 4 | 11, 10, 12 | Landowner hiring | [ ] |
| 5 | 13, 14 | Farmer response | [ ] |
| 6 | 1, 4 | Dashboard and administration | [ ] |
| 7 | All | Form library (Zod, React Hook Form), performance, tests, CI/CD, deployment | [ ] |

## 9. Dependencies and risks
| Item | Effect | Mitigation |
|---|---|---|
| Shared base (Member 1) | Pages cannot be completed without it | Prepare accounts and plan in the meantime |
| Farmer pages (Member 2) | Hire button passes `?farmerId=` to page 11 | Test by entering the address directly |
| Admin account | Needed for page 4 and project approval | Request from the back-end owner |
| Shared live database | Test actions affect real records | Change only self-created records |

## 10. Test plan
The cases below are planned; results are recorded after execution.

| ID | Test case | Expected result | Result |
|---|---|---|---|
| TC1 | Create a profile, then create it again | First succeeds; second returns `409` | |
| TC2 | Add land with valid data | Listed under My Lands | |
| TC3 | Add land with size 0 | Field error | |
| TC4 | Upload a valid 2 MB PNG | Shown in gallery | |
| TC5 | Upload a PDF, a file over 5 MB, or an 11th image | Rejected with message | |
| TC6 | Delete land that has a photograph | `400`; land retained | |
| TC7 | Send the same hiring request twice | Second returns `409` | |
| TC8 | Farmer accepts a request | Request accepted; land occupied | |
| TC9 | Change availability of occupied land | Disabled or `400` | |
| TC10 | Complete an accepted request | Land available | |
| TC11 | Another landowner opens the request | `403` | |

## 11. Conclusion
The module delivers the land and hiring functions of ChasiConnect through 14 pages. Building profile and land management first establishes the data on which browsing, hiring and the dashboard depend.

## References
1. `backend.md`, `AGENTS.md` and `design/DESIGN.md`, ChasiConnect front-end repository.
2. Landowner controllers, services and data transfer objects, ChasiConnect back-end repository.
3. ChasiConnect API documentation: https://cashiapi.thepixtech.com/api/docs

## Appendix A: API to UI mapping (Landowner module)
| Endpoint | Page | UI action | Role |
|---|---|---|---|
| POST /landowner-profiles | /landowner/profile/new | Create form | Landowner |
| GET /landowner-profiles | /admin/landowners | Paginated table | Admin |
| GET /landowner-profiles/me | /landowner/profile | View profile | Landowner |
| PATCH /landowner-profiles/:id | /landowner/profile | Edit form | Landowner |
| POST /lands | /landowner/lands/new | Create form | Landowner |
| GET /lands | /lands | Search, filters, pages | Farmer, Admin |
| GET /lands/my | /landowner/lands | Own land table | Landowner |
| GET /lands/:id | /lands/[id] | Land details | Any |
| PATCH /lands/:id | /landowner/lands/[id] | Edit form | Landowner |
| DELETE /lands/:id | /landowner/lands | Delete with confirmation | Landowner |
| GET /lands/:id/projects | /landowner/lands/[id] | Project list | Landowner |
| PATCH /lands/:id/availability | /landowner/lands | Availability control | Landowner |
| POST /land-images | /landowner/lands/[id] | Upload photograph | Landowner |
| GET /lands/:id/images | /lands/[id] | Gallery | Any |
| PATCH /land-images/:id | /landowner/lands/[id] | Replace photograph | Landowner |
| DELETE /land-images/:id | /landowner/lands/[id] | Delete with confirmation | Landowner |
| POST /hiring-requests | /landowner/hiring/new | Send request | Landowner |
| GET /hiring-requests | /landowner/hiring, /farmer/hiring | List with status filter | Landowner, Farmer |
| GET /hiring-requests/:id | /landowner/hiring/[id], /farmer/hiring/[id] | Request details | Participant |
| PATCH /hiring-requests/:id | /landowner/hiring/[id] | Edit form | Landowner |
| DELETE /hiring-requests/:id | /landowner/hiring | Delete with confirmation | Landowner |
| PATCH /hiring-requests/:id/respond | /farmer/hiring, /farmer/hiring/[id] | Accept or reject | Farmer |
| PATCH /hiring-requests/:id/cancel | /landowner/hiring | Cancel | Landowner |
| PATCH /hiring-requests/:id/complete | /landowner/hiring | Mark complete | Landowner |

## Appendix B: Course requirement plan (CSC4161)
| Mandatory requirement | Plan for this module |
|---|---|
| Figma design and implementation from it | Confirm that Figma frames cover all 14 pages on desktop and mobile, with loading, empty and error states; note justified changes |
| Consistent page design | Shared layout, tokens and components; a shared toast component is still required |
| Form validation | Client rules as in Section 5; field messages; disabled submit; server 400 and 409 messages |
| Proper use of hooks | Built-in hooks where needed; shared `useAuth` and `useDebounce`; no effects for derived values |
| Rendering methods | SSR, CSR and Suspense as in Section 4; SSG is provided by the landing page (Member 1) |
| Optimization | `next/image`, `next/font`, `next/dynamic`, pagination, debounced search, caching, metadata; measured before and after |
| UI for all APIs | Appendix A |
