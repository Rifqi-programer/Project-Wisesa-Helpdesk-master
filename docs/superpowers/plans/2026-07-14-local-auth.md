# Local Auth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire the existing login and register pages to the local Next.js auth API routes backed by SQL Server.

**Architecture:** Keep the existing route handlers in `app/api/auth/**/route.ts` as the backend-for-frontend layer. Update client pages to call relative local routes and store only safe user display data for current dashboard compatibility.

**Tech Stack:** Next.js 16.2.9 App Router, React 19.2.4, SQL Server via `mssql`, bcrypt via `bcryptjs`, Node built-in test runner.

## Global Constraints

- Read relevant Next.js local docs in `node_modules/next/dist/docs/` before changing route-handler behavior.
- Use `database/setup.sql` as the database schema source.
- Do not add a new external auth backend.
- Do not store passwords or password hashes in browser storage.
- Keep changes scoped to login/register wiring and DB env documentation.

---

### Task 1: Auth Page Endpoint Regression Test

**Files:**
- Create: `tests/auth-pages.test.mjs`

**Interfaces:**
- Consumes: `app/login/page.tsx`, `app/register/page.tsx`
- Produces: static regression coverage for endpoint wiring

- [ ] **Step 1: Write the failing test**

```js
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const loginPage = readFileSync("app/login/page.tsx", "utf8");
const registerPage = readFileSync("app/register/page.tsx", "utf8");

test("login page posts to the local auth API", () => {
  assert.match(loginPage, /fetch\(["'`]\/api\/auth\/login["'`]/);
  assert.doesNotMatch(loginPage, /api\/authapi\/login/);
});

test("login page sends remember preference to the local API", () => {
  assert.match(loginPage, /JSON\.stringify\(\{\s*email,\s*password,\s*remember\s*\}\)/s);
});

test("register page posts to the local auth API", () => {
  assert.match(registerPage, /fetch\(["'`]\/api\/auth\/register["'`]/);
  assert.doesNotMatch(registerPage, /api\/authapi\/register/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/auth-pages.test.mjs`

Expected: FAIL because login and register still call `/api/authapi/...`.

- [ ] **Step 3: Implement minimal page wiring**

Modify `app/login/page.tsx`:

```ts
const res = await fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password, remember }),
});
```

Store safe user data and redirect:

```ts
localStorage.setItem("user", JSON.stringify(data.user));
window.location.href = data.user?.role === "teknisi" ? "/dashboard-teknisi" : "/dashboard";
```

Modify `app/register/page.tsx`:

```ts
const res = await fetch("/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, password }),
});
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/auth-pages.test.mjs`

Expected: PASS.

### Task 2: Local DB Environment Example

**Files:**
- Create: `.env.example`

**Interfaces:**
- Consumes: `lib/db.ts`
- Produces: documented local SQL Server variables

- [ ] **Step 1: Write the failing test**

Extend `tests/auth-pages.test.mjs`:

```js
const envExample = readFileSync(".env.example", "utf8");

test("env example documents SQL Server connection variables", () => {
  assert.match(envExample, /DB_SERVER=/);
  assert.match(envExample, /DB_NAME=helpdesk/);
  assert.match(envExample, /DB_USER=/);
  assert.match(envExample, /DB_PASSWORD=/);
  assert.match(envExample, /DB_INSTANCE=/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/auth-pages.test.mjs`

Expected: FAIL because `.env.example` does not exist yet.

- [ ] **Step 3: Add `.env.example`**

```dotenv
DB_SERVER=localhost
DB_NAME=helpdesk
DB_USER=sa
DB_PASSWORD=your_password_here

# Isi hanya jika memakai named instance, contoh: SQLEXPRESS.
# Kosongkan atau hapus baris ini untuk default instance.
DB_INSTANCE=
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/auth-pages.test.mjs`

Expected: PASS.

### Task 3: Build Verification

**Files:**
- Modify: none unless verification exposes a real issue

**Interfaces:**
- Consumes: all modified files
- Produces: verified project state

- [ ] **Step 1: Run lint**

Run: `npm run lint`

Expected: exits with code 0.

- [ ] **Step 2: Run production build**

Run: `npm run build`

Expected: exits with code 0.

- [ ] **Step 3: Manual smoke command**

Run: `npm run dev`

Expected: Next dev server starts. Visit `/login`, register a user, then log in with that user against the SQL Server database configured in `.env.local`.
