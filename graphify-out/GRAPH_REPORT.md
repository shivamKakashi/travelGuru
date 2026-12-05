# Graph Report - travelGuru  (2026-11-13)

## Corpus Check
- Corpus is ~12,080 words - fits in a single context window. You may not need a graph.

## Summary
- 101 nodes · 179 edges · 16 communities (8 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 98,443 input · 0 output

## Community Hubs (Navigation)
- UI Components (MUI)
- App Shell & Theming
- Travel Advisor API Client
- CRA Build & HTML Shell
- npm Scripts & ESLint
- Package Metadata
- Core React Dependencies
- Browserslist Targets
- Placeholder Image
- axios Dependency
- google-map-react Dependency
- react-dom Dependency
- Unused Google Maps Lib
- react-scripts Dependency
- jest-dom Dependency
- web-vitals Dependency

## God Nodes (most connected - your core abstractions)
1. `@material-ui/core` - 13 edges
2. `react` - 9 edges
3. `Layout()` - 7 edges
4. `getPlaceDetails()` - 7 edges
5. `@material-ui/icons` - 6 edges
6. `@material-ui/lab` - 6 edges
7. `post()` - 6 edges
8. `getPlacesData()` - 6 edges
9. `Create React App` - 6 edges
10. `scripts` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Travel Advisor HTML Shell` --conceptually_related_to--> `Create React App`  [INFERRED]
  public/index.html → README.md
- `#root mount element` --conceptually_related_to--> `React`  [INFERRED]
  public/index.html → README.md
- `Layout()` --calls--> `getPlaceDetails()`  [EXTRACTED]
  src/App.js → src/api/index.js
- `Layout()` --calls--> `getPlacesData()`  [EXTRACTED]
  src/App.js → src/api/index.js
- `Layout()` --calls--> `Lists()`  [EXTRACTED]
  src/App.js → src/components/lists/Lists.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Create React App npm scripts lifecycle** — readme_npm_start, readme_npm_test, readme_npm_run_build, readme_npm_run_eject [EXTRACTED 1.00]

## Communities (16 total, 8 thin omitted)

### Community 0 - "UI Components (MUI)"
Cohesion: 0.18
Nodes (11): @material-ui/icons@^4.11.2, @material-ui/lab@^4.0.0-alpha.60, @material-ui/core, @material-ui/icons, @material-ui/lab, Lists(), SkeletonCard(), TYPE_LABELS (+3 more)

### Community 1 - "App Shell & Theming"
Cohesion: 0.20
Nodes (14): react, DETAIL_TYPES, App(), Layout(), loadProfile(), useStyles, Header(), ThemeSwitcher() (+6 more)

### Community 2 - "Travel Advisor API Client"
Cohesion: 0.28
Nodes (12): buildBody(), detailBody(), getPlaceDetails(), getPlacesData(), HEADERS, isoDate(), post(), QUERY (+4 more)

### Community 3 - "CRA Build & HTML Shell"
Cohesion: 0.24
Nodes (9): Poppins Google Font, #root mount element, Travel Advisor HTML Shell, Build Toolchain (webpack, Babel, ESLint), Create React App, npm run build (production build), npm start (development server), npm test (test runner watch mode) (+1 more)

### Community 4 - "npm Scripts & ESLint"
Cohesion: 0.19
Nodes (9): eslintConfig, extends, scripts, build, eject, start, test, react-app (+1 more)

### Community 5 - "Package Metadata"
Cohesion: 0.33
Nodes (5): @testing-library/user-event@^12.8.3, name, private, version, @testing-library/user-event

### Community 6 - "Core React Dependencies"
Cohesion: 0.40
Nodes (5): dependencies, @material-ui/core@^4.12.3, react@^17.0.2, @testing-library/react@^11.2.7, @testing-library/react

### Community 7 - "Browserslist Targets"
Cohesion: 0.67
Nodes (3): browserslist, development, production

## Knowledge Gaps
- **7 isolated node(s):** `react-app`, `react-app/jest`, `npm start (development server)`, `npm test (test runner watch mode)`, `Build Toolchain (webpack, Babel, ESLint)` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 22 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@material-ui/core` connect `UI Components (MUI)` to `App Shell & Theming`, `Package Metadata`, `Core React Dependencies`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **What connects `react-app`, `react-app/jest`, `npm start (development server)` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `dependencies` connect `Core React Dependencies` to `UI Components (MUI)`, `Package Metadata`, `axios Dependency`, `google-map-react Dependency`, `react-dom Dependency`, `Unused Google Maps Lib`, `react-scripts Dependency`, `jest-dom Dependency`, `web-vitals Dependency`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Why does `axios` connect `axios Dependency` to `Travel Advisor API Client`, `Package Metadata`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._