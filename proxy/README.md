# travelguru-proxy

A Cloudflare Worker that holds the RapidAPI key so it never reaches the browser.
The website calls this worker, and the worker adds the key and forwards the request
to the Travel Advisor API. It only accepts requests from the origins in
`wrangler.toml` and only for the six endpoints the app uses.

## First deploy

Run these inside this `proxy/` folder:

```bash
npx wrangler login                    # opens Cloudflare sign-in (a free account is enough)
npx wrangler secret put RAPIDAPI_KEY  # paste your RapidAPI key when asked
npx wrangler deploy                   # prints https://travelguru-proxy.<you>.workers.dev
```

Put the printed URL in the project's `.env.local`:

```
REACT_APP_API_BASE=https://travelguru-proxy.<you>.workers.dev
```

Then rebuild the site (`npm run deploy` in the project root).

## Run locally

Create `proxy/.dev.vars` (git-ignored) containing:

```
RAPIDAPI_KEY=your-key
```

Run `npx wrangler dev`, which serves on http://localhost:8787, and set
`REACT_APP_API_BASE=http://localhost:8787` in `.env.local` while developing.

## Change allowed sites

Edit `ALLOWED_ORIGINS` in `wrangler.toml`, then run `npx wrangler deploy` again.
