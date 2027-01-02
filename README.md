# FlowForge

FlowForge is an AI-powered visual workflow automation platform inspired by n8n and Zapier. The planned product will let users build workflows by connecting nodes, generate workflows from natural language, run and schedule automations, and inspect execution history.

Opening `/` shows the landing page and a simulated inbox workflow. Select a sample email, run the demo, and compare the two branches. Processing is local and deterministic. No email is sent, no data is saved, and no AI service is called. The login and registration routes preview local form validation only. Use sample details. They do not authenticate users or persist credentials.

## Local setup

Use Node.js 24 LTS and npm. This setup was verified with Node.js 24.14.0 and npm 11.9.0.

```sh
cd frontend
npm ci
npm run dev
```

Open the URL Vite prints, typically http://localhost:5173.

| Command from `frontend/` | Purpose |
| --- | --- |
| `npm ci` | Installs the exact versions recorded in `package-lock.json`. |
| `npm run dev` | Starts Vite's dev server with Fast Refresh. |
| `npm run lint` | Runs ESLint and fails on warnings. |
| `npm run build` | Runs TypeScript checks and builds the static site into `dist/`. |
| `npm run preview` | Serves the latest build locally after `npm run build`. |

## Source structure

| Directory under `frontend/src/` | Purpose |
| --- | --- |
| `components/ui` | Reusable UI primitives, starting with a shadcn Card. |
| `components/layout` | Shared page shells and navigation. |
| `components/workflow` | Workflow canvas, nodes, and editor controls. |
| `pages` | Components rendered by routes. |
| `hooks` | Reusable React hooks. |
| `services` | API clients and integration code. |
| `store` | Shared client state. |
| `types` | Shared domain types. |
| `utils` | Small reusable helpers, starting with `cn`. |
| `assets` | Static assets imported by application code. |

A `.gitkeep` preserves each directory that has yet to receive source files.

## Frontend dependencies

| Direct dependency | Purpose |
| --- | --- |
| `react`, `react-dom` | Define components and mount the React application in the browser. |
| `react-router` | Maps browser URLs to pages, starting with the single `/` route. |
| `lucide-react` | Supplies SVG icons, including the confirmation icon. |
| `clsx`, `tailwind-merge` | Build conditional class strings and resolve conflicting Tailwind classes in shadcn components. |
| `zustand` | Provides shared client state for future editor and workflow screens. |
| `@xyflow/react` | Renders the draggable demo graph. |
| `motion` | Animates the landing page introduction. |
| `recharts`, `react-is` | Provide future analytics charts and the matching React peer dependency required by Recharts. |
| `vite`, `@vitejs/plugin-react` | Serve and bundle the app and enable React Fast Refresh during development. |
| `tailwindcss`, `@tailwindcss/vite` | Compile utility classes and CSS theme tokens through Vite. |
| `typescript` | Checks application types and the Vite configuration. |
| `@types/react`, `@types/react-dom`, `@types/node` | Supply typings for React, React DOM, and Node APIs used by build tooling. |
| `eslint`, `@eslint/js` | Run lint checks and supply the recommended JavaScript rules. |
| `typescript-eslint` | Adds TypeScript parsing and recommended lint rules. |
| `eslint-plugin-react-hooks` | Checks React Hooks usage. |
| `eslint-plugin-react-refresh` | Checks that component exports work with Vite Fast Refresh. |
| `globals` | Declares browser and Node globals for the files that run in each environment. |

shadcn/ui components live in source. `frontend/components.json` sets component paths and theme defaults for future additions.

## Planned backend

The planned backend uses Node.js, Express, PostgreSQL, Prisma, Redis, BullMQ, and Socket.IO. See [LEARNING.md](LEARNING.md) for setup decisions and concepts to study before the next phase.

## Local API (Node 24)

Start these in separate terminals from the repository root. No credentials or database are required.

1. Run `cd backend`, `npm ci`, then `npm run dev`.
2. Run `cd frontend`, `npm ci` on first setup, then `npm run dev`.
3. Open http://localhost:5173 and check the footer. Use the refresh icon to recheck after starting or stopping the API.

GET http://127.0.0.1:5050/api/health checks process liveness only. The account forms remain local previews. For alternate ports, copy the relevant .env.example to .env and restart both processes. FRONTEND_URL must match the exact browser origin. VITE_API_URL is the API origin without a trailing slash. Vite variables are public.

From backend, run `npm test` for HTTP tests, or `npm run build` followed by `npm start` for compiled JavaScript.

## PostgreSQL setup

Use a dedicated local development database. With an existing Homebrew PostgreSQL installation on macOS, start its service and run `createdb flowforge` once. For a fresh install with Homebrew:

```sh
brew install postgresql@17
brew services start postgresql@17
"$(brew --prefix postgresql@17)/bin/createdb" flowforge
```

From the repository root:

```sh
cd backend
npm ci
cp -n .env.example .env
npm run db:migrate
npm run dev
```

If .env already exists, add DATABASE_URL manually. The example assumes a local PostgreSQL server on port 5432 with the current OS user. Adapt the connection URL to match your role and authentication settings. Keep real credentials in .env only.

Check http://127.0.0.1:5050/api/ready for database connectivity and access to the users table. A 503 indicates that configuration, connectivity, permissions or the migration needs attention. /api/health and the footer still check only Express. The auth forms are still previews.

Both dev and build regenerate Prisma Client. For integration testing, point TEST_DATABASE_URL at a separate migrated test database and run npm run test:db. This creates a temporary record inside a transaction and checks that a duplicate email rolls it back.
