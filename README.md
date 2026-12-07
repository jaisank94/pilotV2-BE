# PilotV2 API: medication review for clinics and pharmacists

**Problem.** A patient on several medications can be harmed by combinations nobody checked. In a clinic, the medication list, the pharmacist's review and the physician's sign-off often live in different places, so interaction checks get skipped or lost.

**Why it matters.** A structured review that flags drug–drug interactions, records each reviewer's notes and produces a report the care team can file closes that gap.

**What this is.** The REST API behind PilotV2: one place where a clinic registers patients, a pharmacist reviews their medications against a drug-interaction database, a physician adds comments, and the result is exported as a PDF report. The Angular front end is in [pilotV2-FE](https://github.com/jaisank94/pilotV2-FE).

> Freelance build for a healthcare client, 2021. I built the front end and the API end to end. Shared with the client's permission.

## How it works

```
Angular SPA ──JWT──▶ Express API ──▶ MongoDB (patients, users, reports, reference data)
                         │
                         ├──▶ Interaction lookup (10,471 drug pairs, 2,880 drugs)
                         ├──▶ html-pdf  ──▶ report PDF / ZIP of many reports
                         └──▶ AWS S3     ──▶ patient file uploads
```

- **Seven roles, one login.** Patient, pharmacy tech, pharmacist, physician, clinic, practitioner and super admin share one auth record ([`auth.model.js`](src/components/auth/auth.model.js)); each role has its own router under [`src/components/users`](src/components/users).
- **Every route but login needs a JWT.** [`index.js`](src/index.js) mounts [`user.auth.js`](src/middleware/user.auth.js) in front of every router except `/user` (login, password reset, contact) and `/data` (reference lists). Missing or invalid tokens get a 401.
- **Interaction check.** [`query.js`](src/utils/query.js) pairs every drug in a patient's medication history and looks each pair up in the interaction collection (severity, documentation level, onset, effect, summary).
- **Reports.** A report ([`report.model.js`](src/components/reports/report.model.js)) holds conditions, medication and OTC history, allergies, vaccinations, concerns, interactions and the pharmacist's and physician's notes. [`report.controller.js`](src/components/reports/report.controller.js) renders it to PDF, or several into one ZIP.
- **Reference data** (drugs, interactions, conditions, surgeries, therapies) ships as JSON in [`src/data`](src/data) and is loaded through `/seed`, which is off unless `ALLOW_SEED=true`.
- **Config only from the environment.** [`environment.js`](src/config/environment.js) fails fast if a required variable is missing; see [`.env.example`](.env.example).

## Live demo

Not deployed. [ask: deploy URL, or a short video walkthrough]

## Run it

Needs Node 22.9+ and MongoDB.

```bash
cp .env.example .env      # fill in MONGODB_URI, JWT_SECRET, AWS_* values
npm ci
npm run dev               # or: npm start
# one time, to load reference data: set ALLOW_SEED=true, call the /seed routes, then set it back to false
```

`npm run check` syntax-checks every source file; CI runs it on each push.

## What's next

- Tests: there are none yet. First targets are the auth middleware and the interaction lookup.
- Interaction lookup makes n² database queries; replace with one `$in` query on both drug columns.
- Patient uploads are written with `public-read`; switch to private objects and signed URLs.
- Per-role authorization (today any logged-in user can call any role's routes), input validation, and rate limiting on login.
- Upgrade Mongoose 5 and the AWS SDK v2, both end-of-life.

## License

Client work: all rights reserved by the client. Shown here as a portfolio sample.
