# PharmaCare — Pharmacy Inventory & Demand Planning

A responsive academic pharmacy inventory management project with a browser-based demo and a separate Node.js/Express/MongoDB API.

## Project modules

### Frontend demo
Open `index.html` in a modern browser or deploy the repository root with GitHub Pages. It provides:
- Overview KPIs, alerts, stock movement visualizations and suggested replenishment
- Medicine catalog CRUD, search and category/status filters
- Structured stock receipts, dispensing, waste and signed adjustments
- Stock movement ledger with CSV export
- Batch/expiry watchlist and FEFO-oriented review
- Demand/reorder estimates and fast-/slow-moving insights
- Inventory CSV and full JSON backup/restore
- Browser-local persistence

### Backend API
See [backend/README.md](backend/README.md). The API includes inventory CRUD/archive, paginated movement history, transaction-based stock changes, health status and a transparent demand forecast endpoint.

## Run the API locally
1. Install Node.js 20+ and MongoDB (Atlas or a local replica set).
2. In a terminal:
   ```bash
   cd backend
   cp .env.example .env
   ```
3. Set `MONGODB_URI` in `.env`, then:
   ```bash
   npm install
   npm run dev
   ```
4. Health endpoint: `http://localhost:5000/api/health`.

The static Pages demo currently uses browser localStorage; it is not automatically connected to the API. Configure `CLIENT_ORIGIN` for your local frontend origin before making browser API requests.

### Python trend forecasting service
The optional [ML service](ml-service/README.md) fits a simple linear regression to at least 3 monthly sales values and returns a demand/reorder estimate with a rough confidence indicator. It is accessible from the dashboard's **Trend-based ML forecast** panel when both backend services are running.

Start it separately:
```bash
cd ml-service
python -m venv .venv
# activate the virtual environment
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```
Then start the Node API with `ML_SERVICE_URL=http://127.0.0.1:8001` in `backend/.env`. This is a trend baseline for academic demonstration, not a trained clinical or production-grade forecasting system.

## Run the complete local stack with Docker
If Docker Desktop is installed, run from the repository root:
```bash
docker compose up --build
```
Then open the web app at http://localhost:8080 and API health at http://localhost:5000/api/health. The compose setup starts MongoDB as a single-node replica set (needed for stock transactions), the Node API, and the Python forecast service. In the dashboard, open **Settings → Backend API connection** and test the API; its default local address is http://localhost:5000.

Stop the stack with `docker compose down`. To also delete the demo database volume, use `docker compose down -v` (this permanently removes saved MongoDB data).

## GitHub Pages
Repository Settings → Pages → Deploy from a branch → `main` → `/(root)`. The expected site is [PharmaCare on GitHub Pages](https://aryanjaiswal1611.github.io/PRARMACARE/).

## Academic/demo limitations and production checklist
- Forecasts are baseline calculations from monthly sales, not a trained ML model.
- The demo inventory and its movement ledger are local to one browser.
- The API is a development foundation: add user authentication, pharmacy/tenant authorization, audit and backup policies, and deployment secrets before exposing it publicly.
- Use MongoDB Atlas or a replica-set deployment for transactional stock movements.
- Verify product/batch expiry and all purchasing decisions with a qualified pharmacy operator. This prototype is not clinical guidance.
