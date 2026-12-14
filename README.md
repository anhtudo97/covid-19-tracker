# COVID-19 Tracker

A single-page dashboard showing confirmed, recovered and death counts, globally or per country, with a daily trend chart.

## Tech stack

- React 18 and TypeScript
- Vite
- Tailwind CSS v4 and [shadcn/ui](https://ui.shadcn.com)
- Recharts (through the shadcn/ui chart component) and `react-countup`
- zod for validating API responses
- oxlint (type-aware) and oxfmt
- husky, lint-staged and commitlint

## Requirements

- Node.js 22.22.1 or later
- Yarn 1.x (`corepack enable`)

## Getting started

```bash
yarn install
yarn dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | Description                                            |
| ------------------- | ------------------------------------------------------ |
| `yarn dev`          | Start the development server (`yarn start` also works) |
| `yarn build`        | Type-check, then build for production into `build/`    |
| `yarn preview`      | Serve the production build locally                     |
| `yarn typecheck`    | Run the TypeScript compiler without emitting files     |
| `yarn lint`         | Lint and type-check with oxlint                        |
| `yarn lint:fix`     | Same, applying automatic fixes                         |
| `yarn format`       | Format files with oxfmt                                |
| `yarn format:check` | Check formatting without writing                       |

## Project structure

```
src/
  api/            data fetching
  components/     Cards, Chart, CountryPicker
  components/ui/  shadcn/ui components
  lib/            shared helpers
  App.tsx         root component
  main.tsx        entry point
  types.ts        shared types
```

`@/` is an alias for `src/`.

To add a shadcn/ui component:

```bash
npx shadcn@latest add <component>
```

## Git hooks and commit messages

- `pre-commit` formats and lints staged files, then runs `yarn lint` on the whole project.
- `commit-msg` enforces [Conventional Commits](https://www.conventionalcommits.org), for example `feat: add country search` or `fix: handle API errors`.

## Data source

Data comes from [disease.sh](https://disease.sh) (`https://disease.sh/v3/covid-19`, no API key; see `src/api/index.ts`). This is a third-party service, and it may be unavailable. When requests fail, the cards stay in their loading state.

Responses are validated with the schemas in `src/api/schemas.ts`.

The daily history behind the trend chart ends on 9 March 2023. The date shown on the cards is the time the API last refreshed, not the date the figures were reported.
