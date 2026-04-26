# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Pocket Heist is a Next.js 16 application for creating and managing playful office pranks and challenges. Users can create "heists" (missions), assign them to crew members, and track their completion.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run Vitest tests
npm run test -- -t <pattern>  # Run tests matching pattern
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16 with App Router
- **UI**: React 19, Tailwind CSS v4, Lucide icons
- **Styling**: CSS modules for components, Tailwind utilities for pages
- **Testing**: Vitest with Testing Library (jsdom environment)
- **Language**: TypeScript (strict mode)

### Directory Structure

```
app/
  (public)/        # Public routes: login, signup, preview, splash page
  (dashboard)/     # Protected routes: heist management (uses Navbar)
  layout.tsx       # Root layout with global styles
  globals.css      # Tailwind v4 + theme configuration
components/
  Navbar/          # Shared navigation component
tests/
  components/      # Component tests
```

### Routing Conventions

- **Route groups**: `(public)` and `(dashboard)` are organized using Next.js route groups (parentheses create groups without adding URL segments)
- **Layouts**: Each group has its own layout; `(dashboard)` includes the Navbar, `(public)` does not
- **Path alias**: `@/*` maps to the project root for imports

### Styling System

- Tailwind v4 with custom theme in `app/globals.css`
- Color palette: primary (#C27AFF), secondary (#FB64B6), dark/light backgrounds
- Component-specific styles use CSS modules (e.g., `Navbar.module.css`)

### Testing

- Tests live in `tests/` directory (not co-located with components)
- Vitest configured with `vite-tsconfig-paths` for `@/` alias resolution
- Global test helpers enabled; `@testing-library/jest-dom` matchers available
- Setup file: `vitest.setup.ts`

### Configuration Files

- `next.config.ts` - Minimal Next.js config
- `vitest.config.mts` - Vitest + React plugin + tsconfig paths
- `eslint.config.mjs` - ESLint with Next.js core web vitals and TypeScript
- `postcss.config.mjs` - Tailwind PostCSS plugin
- `tsconfig.json` - Strict TypeScript with paths configuration
