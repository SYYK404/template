# Frontend Templates

Modern frontend template collection. The Vite templates are the default choice for new client-side applications. The Webpack templates remain available for compatibility-focused use cases.

## Templates

| Directory | Stack | Maintenance |
| --- | --- | --- |
| `react18-ts-vite/` | React 19, TypeScript, Vite 8 | Default React client template |
| `vue3-ts-vite/` | Vue 3.5, TypeScript, Vite 8 | Default Vue client template |
| `react18-ts-nextjs/` | React 19, Next.js 16 | Full-stack App Router template |
| `react18-ts-webpack/` | React 19, Webpack 5 | Compatibility maintenance |
| `vue3-ts-webpack/` | Vue 3.5, Webpack 5 | Compatibility maintenance |
| `react+typescript/` | React 16, Webpack 4 | Legacy maintenance only |

## Requirements

- Node.js 22.x
- npm 10 or later

Each modern template commits a `package-lock.json`. Use `npm ci` for reproducible installs after cloning or in automation.

## Verification

Every modern template provides the same quality commands:

```bash
npm run lint
npm run lint:style
npm run format:check
npm run typecheck
npm test
npm run build
```

See the individual template README files for runtime and framework details. The latest repository-wide modernization is documented in [CHANGELOG.md](CHANGELOG.md).
