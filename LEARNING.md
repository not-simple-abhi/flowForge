# FlowForge learning notes

Record the problem, the decision, and why it was made as each phase is implemented. Include tradeoffs when they affect future work.

## Phase 1 · Frontend initialization

- **React entry point and routing.** `index.html` supplies the root element. `src/main.tsx` mounts React in Strict Mode and sets up `BrowserRouter`. `src/App.tsx` maps `/` to the temporary page. Strict Mode runs additional development checks to surface unsafe render and effect behavior. When client-side routes expand, a production host will need to serve `index.html` for direct requests to those routes.
- **Dev server, type checking, and production output.** Vite serves modules and refreshes edited components during development. The build runs `tsc -b` first so type errors fail the build, then Vite produces static assets. The TypeScript project references give browser code and Node-based tooling separate compiler settings. Both use strict mode. TypeScript 6 is within the supported range of the ESLint TypeScript tooling used here. [Vite guide](https://vite.dev/guide/) · [typescript-eslint compatibility](https://typescript-eslint.io/users/dependency-versions/)
- **Import resolution.** `@/` points to `frontend/src/`. TypeScript's app configuration resolves it for type checking and editor navigation. Vite resolves it at build and runtime, and the root TypeScript config gives component tooling the same alias to discover.
- **CSS-first Tailwind and shadcn.** The Vite plugin compiles Tailwind v4 from `src/index.css`. CSS custom properties map utility names such as `bg-card` to semantic theme values. The manual shadcn setup uses the neutral New York style, keeps the Card editable in `components/ui`, and registers the local `cn` helper. Component-specific dependencies can be added with the components that use them. [Tailwind Vite setup](https://tailwindcss.com/docs/installation/using-vite) · [shadcn component configuration](https://ui.shadcn.com/docs/components-json)
- **Linting and reproducibility.** ESLint's flat config applies recommended JavaScript and TypeScript rules, plus React Hooks and Fast Refresh rules for application source. The lockfile records the complete dependency graph so `npm ci` can reproduce the install.
- **Feature boundaries.** Pages compose UI primitives and feature components. Shared state, API calls, shared types, and assets each have a place to grow as the corresponding feature is built.

## Before building the workflow editor

1. **Components, props, state, and effects.** Learn how React renders from state, how to keep inputs controlled, and how to clean up effects that synchronize with external systems.
2. **Local and shared state.** Keep transient UI state close to its owner. Learn how Zustand selectors let components subscribe to the shared editor state they use.
3. **Nodes, edges, and typed node data.** In React Flow, a node has an ID, a position, and data. An edge identifies its source and target, and can identify handles on those nodes. TypeScript discriminated unions can give different node types their own typed configurations. [React Flow concepts](https://reactflow.dev/learn/concepts/building-a-flow)
4. **Workflow definitions and runs.** A definition describes the graph and node settings. A run records a particular execution and its state. Editor coordinates describe the visual layout, while edges express dependencies the execution engine will interpret.

## Phase 2 · Landing page and interactive inbox demo

Start in `src/pages/LandingPage.tsx`. The page composes navigation, the workflow demo, and template previews. React loads the graph library in its own chunk. A Suspense fallback reserves space while that chunk downloads.

### Trace one run

1. In `WorkflowDemo.tsx`, selecting a sample sets the outcome. The sample determines the branch in advance so both routes are reproducible without calling a model.
2. Clicking Run sets the index to zero. An effect schedules one 750 ms timeout per step. Changing the index or leaving the page clears the previous timer. Reset also restores the original node positions.
3. The path is an ordered list of four IDs. Comparing each ID's position with the current index tells the node whether to wait, highlight, or show a check. The unchosen fifth node fades at the end.
4. React Flow passes data to the custom Task component as props. Dragging changes coordinates through useNodesState. It leaves the order of the steps unchanged. A real execution engine would derive dependencies from edges and evaluate conditions against actual inputs.
5. A ref points to the canvas. ResizeObserver scales its viewport without rewriting node coordinates. CSS grid switches to a single column on narrow screens. Reduced-motion preferences disable the entrance and moving edges.

### Practice

Change the time per step, then reset during a run. Explain why an old timeout must not advance a new run. Next, drag the final node above the first one and explain why it still runs last.

## Phase 3A · Account form preview

Follow an input from the keyboard to the screen in `src/pages/AuthPage.tsx`.

1. React passes the field value from state into the input. Its change handler copies the other fields and updates the edited field.
2. Each render derives validation errors from the current values. The first submit reveals errors and focuses the first invalid input. Editing a field then updates the feedback immediately.
3. The two routes reuse one component with distinct keys. Switching routes mounts a fresh form so password visibility and typed values never carry over.
4. A valid submission starts a short local timer to preview the pending state. The effect cancels it on unmount. Success clears the fields. No API calls, authentication or persistence happen here.

Try submitting mismatched passwords, then edit the first password to match the confirmation. Why does the confirmation error disappear even though you only edited the first field?

## Phase 3B.1 · Follow a health check

1. ApiStatus mounts in the landing footer. The effect fetches the health endpoint and cancels stale requests on retry or unmount.
2. server.ts reads the environment and starts a listener. app.ts builds the middleware chain independently, so tests can use an available port.
3. Requests pass through logging, CORS and JSON parsing. The /api router maps GET /health to a controller that returns JSON. Unmatched requests receive a 404. Parsing errors skip ordinary handlers and reach the four-argument error handler.
4. The footer shows the last check. An unreachable status can mean an offline server, wrong URL or browser CORS restriction. Compare the browser Network panel with a direct GET to diagnose it.

Exercise: Stop the API and refresh the footer status. Restart the API and retry. Why does changing the attempt counter run the effect again?

## Phase 3B.2 · Database readiness

- PostgreSQL enforces uniqueness even if two registrations race. The email constraint compares stored strings, so registration should normalize email consistently before insertion.
- The Prisma schema describes the User model. Generating the client creates TypeScript code. Deploying the migration actually changes PostgreSQL.
- One Prisma client owns a small connection pool per API process. Express receives a probe function, allowing the HTTP tests to simulate failures without a database.
- The probe requests only the first user ID. A successful query on an empty table returns null and still confirms readiness. The route never sends a user record to the browser.
