# Vue 3.5 + TypeScript + Webpack

Compatibility-maintained Vue template for projects that require Webpack. For new client-side applications, prefer `vue3-ts-vite/`.

## Requirements

- Node.js 22.x
- npm 10 or later

## Commands

```bash
npm ci
npm start
npm run lint
npm run lint:style
npm run format:check
npm run typecheck
npm test
npm run build
```

Use `npm run format` only when you want Prettier to modify files. The development server proxies `/api` requests to `http://localhost:8080`.
