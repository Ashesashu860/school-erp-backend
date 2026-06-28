# School ERP Backend

NestJS modular-monolith backend for the School ERP. Built following the project's
[backend architecture](../shcool-erp/docs/backend-architecture.md): Clean Architecture +
DDD-lite per module, Repository + Use-Case patterns, and a multi-tenant database where every
business table carries a `schoolId`.

This first vertical slice ships two features end-to-end:

- **Authentication** — password login issuing JWT access + refresh tokens (role auto-detected).
- **School onboarding** — create a school (tenant) record.

## Tech stack

| Area       | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | NestJS 11 + TypeScript                  |
| Database   | PostgreSQL 16                           |
| ORM        | Prisma                                  |
| Auth       | JWT access + refresh, bcrypt, Passport  |
| Validation | class-validator + global ValidationPipe |
| Docs       | Swagger / OpenAPI (`/docs`)             |
| Tests      | Vitest                                  |
| Pkg mgr    | pnpm                                    |

## Project structure

```
src/
├─ main.ts                 # bootstrap: prefix, ValidationPipe, CORS, Swagger
├─ app.module.ts
├─ shared/
│  ├─ config/              # env loading + validation
│  ├─ prisma/              # @Global PrismaModule + PrismaService
│  ├─ filters/             # unified HTTP exception filter
│  └─ health/              # liveness endpoint
└─ modules/
   ├─ user/                # User entity + repository (used by auth)
   ├─ auth/                # login + refresh (domain/application/infra/presentation)
   └─ school/              # onboarding slice (domain/application/infra/presentation)
```

Each module is split into the four layers from the architecture doc:

- `domain/` — entities + repository **interfaces** (contracts), no framework code.
- `application/` — use-cases (one `execute()` each) + DTOs.
- `infrastructure/` — Prisma repository implementations, token/hashing services.
- `presentation/` — controllers and guards.

## Getting started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start PostgreSQL

```bash
docker compose up -d
```

### 3. Configure environment

```bash
cp .env.example .env
# adjust values as needed (DATABASE_URL, JWT secrets, CORS origin)
```

### 4. Migrate + seed

```bash
pnpm prisma:generate
pnpm db:setup        # runs migrate dev + seed
```

The seed creates a demo school and an admin user so login works out of the box:

- **email:** `admin@demoschool.edu`
- **phone:** `+910000000000`
- **password:** `Admin@123`

### 5. Run

```bash
pnpm start:dev
```

API is served under `http://localhost:8080/api/v1`. Swagger UI: `http://localhost:8080/docs`.

## API

### `POST /api/v1/auth/login`

```json
{ "identifier": "admin@demoschool.edu", "password": "Admin@123", "remember": true }
```

Returns `{ accessToken, refreshToken, user: { id, name, role, schoolId } }`.
`identifier` accepts either an email or a phone number.

### `POST /api/v1/auth/refresh`

```json
{ "refreshToken": "<token>" }
```

Returns a new `{ accessToken, refreshToken }` pair (refresh tokens are rotated).

### `POST /api/v1/onboarding/schools`

```json
{
  "schoolName": "Oakridge International Academy",
  "institutionType": "K-12 School",
  "educationBoard": "CBSE",
  "affiliationKey": "CBSE/AFF/213001",
  "officialEmail": "admin@oakridge.edu",
  "primaryPhone": "+919876543210"
}
```

Creates the school tenant and returns it.

## Tests

```bash
pnpm test
```
