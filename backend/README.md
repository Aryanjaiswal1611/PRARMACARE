# PharmaCare API
Node.js + Express + MongoDB API for inventory and demand planning.

## Requirements
Node.js 20+ and MongoDB local or Atlas.

## Run locally
```bash
cd backend
cp .env.example .env
# Set MONGODB_URI in .env
npm install
npm run dev
```
API defaults to http://localhost:5000. Set CLIENT_ORIGIN to the frontend origin; comma-separated origins are supported.

## Endpoints
- GET /api/health — service/database status
- GET /api/inventory?q=&category=&status=&page=&limit= — inventory search and filters
- GET /api/inventory/:id — medicine detail
- POST /api/inventory — create medicine
- PATCH /api/inventory/:id — update medicine
- DELETE /api/inventory/:id — archive medicine
- GET /api/movements?page=&limit=&sku= — movement history
- POST /api/movements — receipt, sale, waste or signed stock adjustment
- GET /api/forecast?days=30 — baseline demand and reorder estimate
- POST /api/forecast/trend — proxy to Python trend model (requires ML_SERVICE_URL)

Stock movement updates use a MongoDB transaction; use MongoDB Atlas or a local replica set for transaction support. Stock is validated as non-negative whole units.

## Tests
```bash
npm test
npm run lint
```
The GET catalog forecast is a transparent monthly-sales baseline. The optional POST trend endpoint calls the Python linear-regression service using supplied monthly history. Authentication and role permissions are still required before handling real pharmacy data.
\n## Docker\nFrom the repository root, run `docker compose up --build`. The compose file starts MongoDB as a single-node replica set, the Node API, the Python forecasting service, and the static web app. See the root README for local URLs and teardown instructions.\n