# Local Auth Design

## Goal

Make login and register work against the SQL Server schema in `database/setup.sql` through the existing Next.js local API routes.

## Current State

- SQL Server schema defines `dbo.Users` with `Name`, `Email`, `PasswordHash`, `Role`, `CreatedAt`, and `UpdatedAt`.
- Local API routes already exist at `app/api/auth/login/route.ts` and `app/api/auth/register/route.ts`.
- The login and register pages currently call external-style endpoints under `${NEXT_PUBLIC_API_URL}/api/authapi/...`, so they do not use the local Next.js API routes.
- The dashboard currently expects a browser token, while the local login route sets an HTTP-only `session_user` cookie and returns a user object.

## Chosen Approach

Use the local Next.js auth API routes:

- Login form posts to `/api/auth/login`.
- Register form posts to `/api/auth/register`.
- Login stores only non-sensitive user display data in browser storage for current dashboard compatibility.
- Authentication state is based on the `session_user` HTTP-only cookie set by the login API.

This keeps the app self-contained and matches `database/setup.sql`.

## Data Flow

Register:

1. User submits name, email, password, and confirm password.
2. Client validates required fields and matching passwords.
3. Client posts `{ name, email, password }` to `/api/auth/register`.
4. API checks duplicate email, hashes the password with bcrypt, and inserts into `dbo.Users`.
5. Client redirects to `/login` after success.

Login:

1. User submits email, password, and remember preference.
2. Client posts `{ email, password, remember }` to `/api/auth/login`.
3. API fetches `dbo.Users` by email and compares bcrypt hash.
4. API sets `session_user` cookie and returns safe user data.
5. Client stores safe user data for display compatibility and redirects by role: `teknisi` to `/dashboard-teknisi`, others to `/dashboard`.

## Error Handling

- Client keeps existing inline error UI.
- Empty fields fail client-side before calling the API.
- API messages are shown when available.
- Failed or malformed responses fall back to generic error text.

## Configuration

SQL Server connection is configured through `.env.local` values consumed by `lib/db.ts`:

- `DB_SERVER`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- optional `DB_INSTANCE`

An `.env.example` file should document these values without secrets.

## Testing

Use Node's built-in test runner for static regression tests because the project has no configured test framework. Tests should verify:

- Login page posts to `/api/auth/login`.
- Register page posts to `/api/auth/register`.
- Pages no longer call `/api/authapi/...`.
- Login sends the remember flag to the API.

Then run `npm run lint` and `npm run build` for project verification.
