# Fieldwork asset training simulator

This repository contains a React + TypeScript field-assessment training demo and a NestJS API.

## Requirements

- Node.js 20.19 or newer
- npm

## Install

From the repository root:

```sh
npm install
npm run setup
```

## Develop

```sh
npm run dev
```

The React app is served at <http://localhost:5173>. The map is an illustrative,
fictional training area with sample locations for signs, benches, tables, light
fixtures, waste bins, bollards, and bike racks. Select a map marker to view its
asset illustration and example distress form. Assessments and uploaded photos
are kept in the current browser session only.

The form labels and severity choices are demo content, not official inspection
guidance. Replace them with approved asset definitions, severity levels,
business rules, and photo requirements from your assessment manual before
using this for technician training. No real asset or map data is included.

The Nest API is at <http://localhost:3000>, with a health check at `/api/health`.
Vite proxies `/api` requests to Nest.

## Build and test

```sh
npm run build
npm test
```
