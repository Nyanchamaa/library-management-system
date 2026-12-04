# Library Management System — Week 2 Backend

A NestJS + Prisma + PostgreSQL backend providing catalog management, JWT authentication, role-based access control, request validation, and pagination.

## Requirements

- Node.js 20 or newer
- PostgreSQL / Neon database
- A long random `JWT_SECRET`

## Setup (Windows CMD or PowerShell)

```bash
cd api
npm install --legacy-peer-deps
```

Copy `api/.env.example` to `api/.env`, then set `DATABASE_URL` and `JWT_SECRET`. Do not commit `.env` or share database credentials.

Apply migrations and generate Prisma Client:

```bash
npx prisma migrate deploy
npx prisma generate
```

Start the API:

```bash
npm run start:dev
```

If npm reports a peer-dependency conflict between the installed NestJS version and the throttler package, keep the `--legacy-peer-deps` flag shown above.

The API listens on `http://localhost:3000` unless `PORT` is configured.

## Endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create a PATRON and return a JWT |
| POST | `/auth/login` | Public, rate limited | Verify credentials and return a JWT |
| GET | `/users/profile` | Authenticated | Return the signed-in user's profile |
| GET | `/genres` | Public | List genres |
| GET | `/genres/:id` | Public | Get one genre |
| POST | `/genres` | LIBRARIAN | Create a genre |
| PATCH | `/genres/:id` | LIBRARIAN | Update a genre |
| DELETE | `/genres/:id` | LIBRARIAN | Delete a genre (only if no books reference it) |
| GET | `/books` | Public | List, filter, search and paginate books |
| GET | `/books/:id` | Public | Get one book |
| POST | `/books` | LIBRARIAN | Create a book |
| PATCH | `/books/:id` | LIBRARIAN | Update a book |
| DELETE | `/books/:id` | LIBRARIAN | Delete a book |

### Book listing examples

- `GET /books?page=1&limit=10`
- `GET /books?genreId=2`
- `GET /books?search=river` (searches title and author, case-insensitively)
- `GET /books?genreId=2&search=tolkien&page=1&limit=5`

The response includes `data` and `meta` (`total`, `page`, `limit`, `totalPages`). Page must be positive; limit must be between 1 and 100.

## Authentication and roles

Registration creates `PATRON` accounts by default. Passwords are stored as bcrypt hashes. Both register and login return `access_token`; send it as `Authorization: Bearer <token>`.

To test librarian-only endpoints, register an account, then promote that test account in your **development database only** using a trusted database console:

```sql
UPDATE "User" SET "role" = 'LIBRARIAN' WHERE "email" = 'your-test-email@example.com';
```

Log in again after promotion so the newly issued JWT contains the LIBRARIAN role. Never allow public registration to choose its own role.

The login endpoint is limited to 5 attempts per minute per client IP. The throttler's global default is 100 requests per minute.

## Validation

Global `ValidationPipe` uses `whitelist: true` and `transform: true`. Book and Genre create/update DTOs validate all accepted fields. Invalid request bodies return HTTP 400.

## Postman

Import `docs/postman_collection.json` into Postman. Set `baseUrl` to `http://localhost:3000` and set `token` to the JWT returned by login. Run Register, Login, then use the token for protected requests. The collection includes catalog CRUD, filtering, pagination, authentication and profile requests.

## Database

The Prisma schema defines `PATRON` and `LIBRARIAN` roles, Genre, User and Book models. The Week 2 migration adds `User.passwordHash`, `Book.isbn`, and `Book.totalCopies`. Apply migrations to the intended development database before running the application.

## Build and tests

```bash
npm run build
npm test -- --runInBand
```

Run these commands after installing dependencies. This source bundle has not been built against your live Neon database; verify the build and API behavior in your environment before submission.

## Week 3 — Patron catalogue frontend

The `client/` folder contains the React + Vite patron-facing catalogue. It uses the existing NestJS API and does not require a database schema change.

### Frontend setup (Windows CMD or PowerShell)

Open a second terminal while the API is running:

```bash
cd client
npm install
```

The included `client/.env` points to the local API. If you need to recreate it, copy `client/.env.example` to `client/.env` and set:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Keep the NestJS API running in the other terminal at `http://localhost:3000`.

### Week 3 features

- `/` renders the catalogue, search bar, genre filter, and sort control.
- `/books/:id` renders the complete book details returned by the API.
- Search is debounced by 350 ms and clears its previous timeout when the input changes or the component unmounts.
- Book listing requests use `GET /books?genreId=...&search=...` (with page 1 and limit 100); the UI handles the API's `{ data, meta }` response.
- Genre options load from `GET /genres`.
- Loading skeletons, retryable error states, and empty results are included.
- Sorting by title or author is performed in the browser after the API response.

### Run the frontend production build

```bash
cd client
npm run build
```

The frontend expects the API to be available at the URL configured in `VITE_API_URL`. The API already enables CORS in `api/src/main.ts`.
