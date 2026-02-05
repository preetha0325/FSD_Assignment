# Specification

## Summary
**Goal:** Build a simplified Job Scheduler & Automation Dashboard that lets users create jobs, run them with a simulated processing delay, track status transitions, and trigger a configurable webhook upon completion.

**Planned changes:**
- Persist jobs in a single Motoko actor with fields: id, taskName, payload (JSON as Text), priority (Low/Medium/High), status (pending/running/completed), createdAt, updatedAt, and optional completedAt.
- Add backend canister methods to create jobs, list jobs, fetch job details by id, and run a job with validation and clear success/error results.
- Implement backend run behavior: pending → running → (after ~3s) completed, updating timestamps and preventing re-run while running.
- On completion, POST a webhook to a configurable URL with jobId, taskName, priority, payload, completedAt (ISO-8601) and log request/response for debugging.
- Build React UI screens: Create Job form (with client-side JSON validation), Jobs Dashboard table with Status/Priority filters and per-job Run action, and a Job Detail view with pretty-printed payload and back navigation.
- Apply a consistent modern visual theme using Tailwind + Shadcn components with a cohesive non-blue/non-purple-dominant palette.
- Add README.md documentation covering setup, tech stack, job model, architecture, API methods, webhook configuration/behavior, and an AI usage log section.

**User-visible outcome:** Users can create jobs, view/filter them in a dashboard, open job details (including formatted JSON payload), run jobs to see status progress to completion, and have a webhook automatically fired when a job completes.
