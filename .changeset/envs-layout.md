---
"com-udawg-www": minor
---

I moved local configuration into the workspace `.envs/` layout. The committed `.envs/*.sample` files document every variable the site reads (`PORT`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_AUTH_URL`, `NEXT_PUBLIC_TRONGRID_URL`, `NEXT_PUBLIC_ANALYTICS`), `npm run env:init` creates the real files (also from `prepare`), and `npm run env:check` runs in `npm run check`. `next.config.ts` loads `.envs/` with Node's built-in `process.loadEnvFile` before Next.js inlines the `NEXT_PUBLIC_*` values, and `npm run nextjs:dev` starts on `PORT`.
