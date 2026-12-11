# OSAMdle - Fieldwork Asset Training Simulator

This repository contains the OSAMdle field-assessment training web application built with React, TypeScript, and Vite.

## Requirements

- Node.js 20 or newer
- npm

## Install

From the repository root:

```sh
npm run setup
```

## Develop

```sh
npm run dev
```

The app runs at <http://localhost:5173>.

## Build and Lint

```sh
npm run build
npm run lint
```

## Deploying to Vercel

Set the Vercel project root directory to `client` so Vercel deploys the app and the API handlers in `client/api`.

Configure these environment variables in the Vercel project:

- `EXAMPLES_ADMIN_PASSWORD`: the private password required to manage examples.
- `GITHUB_TOKEN`: a GitHub token with Contents write access to this repository.
- `GITHUB_OWNER`: repository owner.
- `GITHUB_REPO`: repository name.
- `GITHUB_BRANCH`: target branch (defaults to `main`).
- `REPO_BASE_PATH`: path to the public directory in the repository (defaults to `client/public`).

Do not use a `VITE_` prefix for the admin password or GitHub token; Vite exposes prefixed values to browser code. For local testing of the API routes, run `vercel dev` from the `client` directory with the same environment variables configured. `npm run dev` starts Vite only, so API-backed example changes require the Vercel development server.
