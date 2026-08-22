# React 19 + TypeScript + Next.js 16

Full-stack React template using the Next.js App Router. It includes a server component page, a client component interaction, a health-check route, and a server-only environment variable example.

## Requirements

- Node.js 22.x
- npm 10 or later

## Commands

```bash
npm ci
npm run dev
npm run lint
npm run lint:style
npm run format:check
npm run typecheck
npm test
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` and set `APP_NAME` as needed. `APP_NAME` is read only on the server and empty values are rejected. Do not use the `NEXT_PUBLIC_` prefix for secrets.

The health-check route is available at `/api/health`.
