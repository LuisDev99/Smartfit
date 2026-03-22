# MiniSmartFit

A fitness member management mini-app. Backend API built with Express + TypeScript + TypeORM, frontend with React + Vite, Postgres for persistence.

## Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- Docker + Docker Compose

## Running Locally

### 1. Start the database + API

```bash
docker compose up -d
```

This starts Postgres and builds the backend image. The API container runs migrations and seeds plans automatically before starting. Give it a few seconds to be ready.

API runs at http://localhost:3000
Swagger UI at http://localhost:3000/swagger

### 3. Frontend

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

UI runs at http://localhost:5173

## Environment

The `.env.example` in `Backend/` has defaults that match the Docker Compose setup. No changes needed for local dev.

## Scripts (Backend)

| Command | Description |
|---|---|
| `pnpm dev` | Start dev server with hot reload |
| `pnpm migration:run` | Run pending migrations |
| `pnpm migration:revert` | Revert last migration |
| `pnpm seed` | Seed plan data |
| `pnpm test` | Run tests |
| `pnpm build` | Compile for production |
