# Travel Advisor

Find the best restaurants, hotels and attractions around you. Search a city or move the map, and the list updates with top-rated places from TripAdvisor, with addresses and map pins.

![Travel Advisor homepage](docs/screenshots/homepage.jpg)

## Features

- **Homepage** with a city search, "Use my location", category shortcuts and popular Indian destinations.
- **Map explorer** where the list follows the map: pan or zoom and the places update.
- **Place details:** rating, reviews, ranking, address, price level and cuisine tags.
- **Map pins** for the top places in view, with a highlighted card when you click a pin.
- **Three color profiles** (Cocoa, Sage and Graphite), applied to the whole app, including the map style. Your choice is remembered.
- **Filters** for place type (restaurants, hotels, attractions) and minimum rating.

![Map explorer with place cards and pins](docs/screenshots/explore.jpg)

## Tech stack

- React 17 (Create React App)
- Material-UI v4 (`@material-ui/core`, `lab`, `icons`)
- `google-map-react` with the Google Maps JavaScript API
- Travel Advisor API via RapidAPI, reached through a Cloudflare Worker proxy
- GitHub Pages for hosting

## Project structure

```
src/
  App.js                 Home / explorer routing, shared state
  api/index.js           API client (talks to the proxy, caches details)
  theme.js               The three color profiles and map styles
  components/
    home/                Homepage: hero, categories, destinations, steps
    header/              App bar, city search, color profile switcher
    citySearch/          City picker shared by header and homepage
    lists/               Place list with filters and loading states
    placeDetails/        Place card
    map/                 Map and price/rating markers
proxy/                   Cloudflare Worker that keeps the API key off the site
```

## Getting started

Requirements: Node.js 18 or newer, and a RapidAPI key for the Travel Advisor API and a Google Maps JavaScript API key.

```bash
npm install
```

### 1. Set up the environment

Copy `.env.example` to `.env.local` and fill it in:

```
REACT_APP_API_BASE=http://localhost:8787
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

### 2. Run the proxy

The RapidAPI key is never put in the website. It lives in a small Cloudflare Worker, which the app calls instead. For local development, create `proxy/.dev.vars` (git-ignored):

```
RAPIDAPI_KEY=your-rapidapi-key
```

Then, in a separate terminal:

```bash
cd proxy
npx wrangler dev
```

See [proxy/README.md](proxy/README.md) for deploying the worker.

### 3. Start the app

```bash
npm start
```

Open http://localhost:3000. The proxy only accepts requests from `http://localhost:3000` and the GitHub Pages site, as set in `proxy/wrangler.toml`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app in development mode on port 3000 |
| `npm run build` | Builds the production site into `build/` |
| `npm test` | Runs the test runner |
| `npm run deploy` | Builds the site and publishes `build/` to the `gh-pages` branch |

## Deployment

The live site is served by GitHub Pages from the `gh-pages` branch.

1. Deploy the proxy: `cd proxy`, then `npx wrangler secret put RAPIDAPI_KEY` and `npx wrangler deploy`.
2. Set `REACT_APP_API_BASE` in `.env.local` to the worker's `*.workers.dev` URL.
3. Restrict the Google Maps key to `https://shivamkakashi.github.io/*` and `http://localhost:3000/*` in Google Cloud Console.
4. Run `npm run deploy`.

## Notes and limits

- The Travel Advisor API has a free-plan quota of 500 requests a month. Place details are cached in the browser to save requests, and only the top places in view get details.
- Attractions have no address or map coordinates in the API, so they appear in the list without map pins.
- Google's map script needs its key in the browser, so that key is protected by a website restriction rather than secrecy.

## Credits

Place data from [TripAdvisor](https://www.tripadvisor.com/) via [RapidAPI](https://rapidapi.com/). Maps by [Google](https://developers.google.com/maps).
