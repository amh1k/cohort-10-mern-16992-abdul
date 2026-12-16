# cohort-10-mern-16992-abdul

Cohort 10 — MERN (NodeJS + ReactJS) assignment for Abdul Moiz Hussain.

A full-stack **Notes** application: users sign up, log in, and create, edit and delete rich-text notes that only they can see. It includes structured logging (Pino), global error handling, unit tests (Mocha/Chai and Jest), and SonarQube analysis.

## Tech Stack

| Layer | Tools |
|---|---|
| Backend | Node.js, Express 5, TypeScript, MySQL 8 (Prisma), Pino |
| Frontend | React, Vite, TypeScript, Tailwind CSS |
| Testing | Mocha + Chai + Sinon + Supertest (backend), Jest + React Testing Library (frontend) |
| Quality | ESLint, Prettier, SonarQube, GitHub Actions |

## Repository Structure

```
.
├── backend/              # Node.js + Express API
├── frontend/             # React (Vite) app
├── docker/mysql/         # MySQL init script (creates the test database)
├── docker-compose.yml    # MySQL + SonarQube for local development
└── sonar-project.properties
```

## Prerequisites

- Node.js 24 (see `.nvmrc`; run `nvm use`)
- Docker and Docker Compose

## Getting Started

```bash
# 1. Start MySQL (creates databases notes_app and notes_app_test)
npm run db:up

# 2. Backend
cd backend
cp .env.example .env
npm install
npm run dev            # http://localhost:5000

# 3. Frontend (in another terminal)
cd frontend
cp .env.example .env
npm install
npm run dev            # http://localhost:5173
```

Stop the database with `npm run db:down`.

## Scripts

Run these inside `backend/` or `frontend/`:

| Script | What it does |
|---|---|
| `npm run dev` | Start in watch mode |
| `npm test` | Run the unit tests |
| `npm run test:coverage` | Run tests with coverage (fails below 70% lines) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm run build` | Production build |

## SonarQube

```bash
npm run sonar:up                       # start SonarQube on http://localhost:9000 (first login admin/admin)
# In the UI: create a project with key "notes-app" and generate a token
(cd backend && npm run test:coverage)
(cd frontend && npm run test:coverage)
SONAR_TOKEN=<your-token> npm run sonar # run the scanner (Docker)
```

## Git Workflow

This project follows the 10Pshine branching strategy.

- **`main`**: production-ready code. **All pull requests target `main`.**
- **Feature branches**: `feature/frontend/<feature-name>` and `feature/backend/<feature-name>`.
- **Bugfix branches**: `bugfix/frontend/<bug-description>` and `bugfix/backend/<bug-description>`.
- A branch contains either frontend or backend changes, never both.

```bash
git checkout main
git pull origin main
git checkout -b feature/backend/<feature-name>
# ...commit frequently with clear, descriptive messages
git push origin feature/backend/<feature-name>
```

Then open a pull request into `main`. Describe the changes, reference the related task or issue, and get at least one peer review before merging.
