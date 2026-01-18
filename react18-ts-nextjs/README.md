# React 18 + TypeScript + Next.js Template

A modern Next.js 14 template with TypeScript and App Router for full-stack React applications.

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint

# Run style linting
npm run lint:style

# Format code
npm run format
```

## Features

- ⚛️ React 18.3.1 with Server Components and Client Components
- 📘 TypeScript with strict mode enabled
- 🚀 Next.js 14.2.5 with App Router
- 🎨 SCSS support
- 🔧 ESLint + Prettier + Stylelint
- 📦 Path aliases (@/*)
- 🌍 Modern browser support
- ⚡ SWC compiler for fast builds
- 🖼️ Image optimization
- 🔒 Environment variables support

## Project Structure

```
app/
├── layout.tsx    # Root layout
├── page.tsx      # Home page
└── globals.css   # Global styles
src/              # Source code (optional)
public/           # Static assets
```

## Environment Variables

Create a `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Notes

- Next.js has its own build system (Turbopack/Webpack), not Vite
- Uses App Router (new in Next.js 13+)
- Supports Server Components (default) and Client Components ('use client')
- Auto-imports are configured for `react`, `next/link`, `next/image`, etc.
