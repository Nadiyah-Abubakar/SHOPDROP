# ShopDrop Store

A modern e-commerce storefront built with React, TypeScript, Vite, Tailwind CSS, and [shadcn/ui](https://ui.shadcn.com).

## Features

- Product catalog with category filtering and search
- Product detail pages with image galleries
- Shopping cart and wishlist
- Checkout flow
- Light/dark theme support
- Responsive layout

## Tech stack

- [Vite](https://vite.dev/) — build tool and dev server
- [React 18](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — type safety
- [React Router](https://reactrouter.com/) — client-side routing
- [TanStack Query](https://tanstack.com/query) — server state
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [shadcn/ui](https://ui.shadcn.com/) — UI components (Radix UI)
- [Vitest](https://vitest.dev/) — unit tests

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, pnpm, or [Bun](https://bun.sh/)

## Getting started

Clone the repository and install dependencies:

```sh
git clone https://github.com/Nadiyah-Abubakar/shopdrop.git
cd shopdropstore-main
npm install
```

Start the development server:

```sh
npm run dev
```

The app will be available at `http://localhost:8080` (or the next open port Vite assigns).

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Build for production (`dist/`)       |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |
| `npm test`        | Run tests once with Vitest           |
| `npm run test:watch` | Run tests in watch mode           |

## Project structure

```
├── public/           # Static assets (favicon, robots.txt)
├── src/
│   ├── components/   # Reusable UI and layout components
│   ├── context/      # React context providers (cart, wishlist)
│   ├── hooks/        # Custom hooks
│   ├── lib/          # Utilities
│   ├── pages/        # Route-level page components
│   ├── test/         # Test setup
│   ├── App.tsx       # Routes and app shell
│   └── main.tsx      # Application entry point
├── index.html        # HTML shell
└── vite.config.ts    # Vite configuration
```

## Building for production

```sh
npm run build
```

Output is written to the `dist/` directory. Serve those files with any static host, or preview locally:

```sh
npm run preview
```

## License

Private — all rights reserved.
