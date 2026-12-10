# King Tajin Wiki

Developer page for [King Tajin](https://king-tajin.dev)

## Stack

- React 19, Vite, Tailwind CSS 4
- Cloudflare Pages with Pages Functions (`functions/`)
- Cloudflare KV (`FEEDBACK_KV`) for feedback and cached mod stats

## Scripts

- `pnpm dev` starts Vite
- `pnpm pages:dev` builds and runs the site with Pages Functions and a local `FEEDBACK_KV`
- `pnpm lint`, `pnpm typecheck`, `pnpm format`, `pnpm format:check`
- `pnpm doctor:report` runs react-doctor
- `pnpm largest-files` lists the longest source files
