# cf-worker-demo

A Cloudflare Worker demo boilerplate.

## Quick Start

```sh
pnpm install
pnpm dev        # local dev at http://localhost:8787
pnpm deploy     # publish to Cloudflare
```

## Scripts

| Script            | What it does                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| `pnpm dev`        | Start local Wrangler dev server on `:8787`.                                                      |
| `pnpm deploy`     | Build and publish the worker to Cloudflare.                                                      |
| `pnpm cf-typegen` | Regenerate `worker-configuration.d.ts` (`Env` type) after changing bindings in `wrangler.jsonc`. |
