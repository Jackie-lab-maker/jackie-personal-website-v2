# Repository guide

The portfolio is a self-contained page at `public/v2/index.html`. The Next.js route at `app/route.js` serves it at `/`, and `next.config.mjs` preserves the `/v2` route.

Keep the portfolio’s assets in `public/v2/assets` or the shared paths under `public/images`. Use pnpm and verify changes with `pnpm build`.
