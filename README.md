## CollaBoard

CollaBoard is a **real‑time collaborative productivity web application** inspired by tools like Jira and Google Planner. Multiple users can create or join workspaces, manage tickets (tasks), and collaborate on planning and execution in real time.

This project’s main purpose is to **learn and master the TanStack ecosystem for React and AWS Amplify as the backend platform**. The app itself is intentionally realistic so you can practice patterns you would use in production.

---

## High‑Level Vision

- **Problem**: Teams need a lightweight but powerful tool to manage tasks, track progress, and collaborate in real time without the complexity of full‑blown enterprise suites.
- **Solution**: CollaBoard provides:
  - **Workspaces** that users can create or join
  - **Boards / ticket lists** for planning work
  - **Tasks / tickets** with status, assignees, priority, and due dates
  - **Real‑time updates** so that changes in one browser are reflected in others
  - **Activity history / comments** on each ticket

From a learning perspective, CollaBoard is a **sandbox** for:

- Practicing **TanStack Router** and **TanStack Query** for client state and data fetching
- Using **AWS Amplify** for auth, APIs, data modeling, storage, and hosting
- Designing a realistic **frontend + backend architecture** with best practices.

---

## Project Goals

- **TanStack mastery**
  - Use **TanStack Router** for routing, layouts, loaders, and mutations.
  - Use **TanStack Query** for server state, caching, invalidation, optimistic updates, and devtools.
  - Apply patterns like **infinite queries**, **dependent queries**, and **prefetching**.

- **Amplify mastery**
  - Use Amplify to provision and manage:
    - Authentication (Cognito)
    - GraphQL or REST APIs
    - Data models (DynamoDB via AppSync or DataStore)
    - File storage (S3)
    - Hosting / CI
  - Practice **schema design**, **authorization rules**, and **environment management**.

- **Application design**
  - Design a clean, modular React app with reusable UI components.
  - Implement real‑time collaboration behavior (subscriptions or polling).
  - Model a realistic ticketing workflow (statuses, assignments, comments, etc.).

---

## Core Features (Planned)

- **Authentication & Accounts**
  - Sign up / sign in / sign out via Amplify Auth (Cognito).
  - Basic profile (name, avatar, email).

- **Workspaces**
  - Create a workspace.
  - Invite users to a workspace (by email or join link).
  - Switch between multiple workspaces.

- **Boards & Views**
  - Board or list view of tickets (e.g., Kanban columns by status).
  - Filters (by status, assignee, priority).
  - Search within a workspace.

- **Tickets / Tasks**
  - Create, update, delete tickets.
  - Fields: title, description, status, priority, assignee, due date, labels.
  - Comments / activity log per ticket.
  - Attachments (files stored in S3 via Amplify).

- **Real‑Time Collaboration**
  - Live updates when tickets change (subscriptions / WebSockets / Amplify).
  - Presence indicators (who’s currently in the board) – optional stretch goal.

- **Productivity Extras (Stretch)**
  - Simple analytics (e.g., tickets per assignee, completion over time).
  - Basic automation rules (e.g., auto‑assign, reminders).

---

## Tech Stack

- **Frontend**
  - **React** (TypeScript)
  - **TanStack Router** for routing
  - **TanStack Query** for server state and caching
  - Modern bundler/dev server (Vite)
  - UI: (TBD – e.g., Tailwind CSS, Radix UI, or a component library)

- **Backend (via Amplify)**
  - **AWS Amplify** for:
    - Auth (Cognito)
    - APIs (AppSync GraphQL or REST)
    - Data storage (DynamoDB)
    - File storage (S3)
    - Hosting

- **Tooling**
  - TypeScript
  - Linting & formatting (ESLint, Prettier – if configured)
  - Testing (TBD)

---

## Architecture Overview

At a high level:

- The **React + TanStack** frontend runs in the browser and:
  - Uses **TanStack Router** to handle pages like:
    - `/` – marketing / landing or redirect
    - `/login` / `/signup` – auth
    - `/app` – main authenticated shell
    - `/app/workspaces/:workspaceId/board` – board view
    - `/app/workspaces/:workspaceId/tickets/:ticketId` – ticket details
  - Uses **TanStack Query** to:
    - Fetch workspace / board / ticket data from Amplify APIs
    - Cache data and keep it in sync with the backend
    - Perform optimistic updates for a snappy UX.

- The **Amplify backend**:
  - Defines a **GraphQL schema or REST routes** for:
    - Workspaces
    - Boards
    - Tickets
    - Comments
    - Users
  - Uses built‑in auth rules to restrict access by user and workspace membership.
  - Optionally uses **subscriptions** to push real‑time updates to clients.

This repo is primarily focused on the **frontend (TanStack) + Amplify integration**, not on building a perfect production‑ready system.

---

## Local Development

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Configure Amplify**

   - Install the Amplify CLI if not installed:

     ```bash
     npm install -g @aws-amplify/cli
     ```

   - Initialize Amplify in the `collaboard` folder:

     ```bash
     amplify init
     ```

   - Add and push resources as you build the backend (auth, API, storage, etc.):

     ```bash
     amplify add auth
     amplify add api
     amplify push
     ```

3. **Run the dev server**

   ```bash
   pnpm dev
   ```

4. Open the app in your browser (usually `http://localhost:5173` or whatever Vite prints).

---

## Learning Focus & Experiments

Use this project as a playground for:

- **TanStack**
  - Exploring advanced query patterns (prefetching, paginated lists, infinite scroll).
  - Implementing route loaders, route‑level mutations, and error boundaries.
  - Integrating TanStack Query with Amplify’s GraphQL/REST APIs.

- **Amplify**
  - Iterating on GraphQL schemas and seeing how resolvers / DynamoDB tables are generated.
  - Testing different authorization rules (`@auth`, groups, owner‑based access).
  - Trying subscriptions for real‑time data.
  - Using Storage (S3) for attachments.

Document new patterns or learnings in this README as you evolve the project.

---

## Roadmap (High‑Level)

- **Phase 1 – Foundations**
  - Basic React + TanStack Router + Vite setup.
  - Amplify initialized with auth and a simple API.
  - Simple workspace and ticket list with CRUD via TanStack Query.

- **Phase 2 – Collaboration & UX**
  - Real‑time updates for tickets.
  - Comments and activity logs.
  - Better UX and visual design for boards.

- **Phase 3 – Advanced Features**
  - Filters, search, and advanced views.
  - Basic analytics and insights.
  - Automation rules and notifications.

---

## Status

This project is **under active development** and serves primarily as a **learning and experimentation environment** for TanStack and Amplify. Expect breaking changes, refactors, and frequent updates as you refine your understanding and architecture.

