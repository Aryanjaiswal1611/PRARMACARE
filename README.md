# PharmaCare — AI-Based Inventory Management

A responsive pharmacy inventory management prototype based on the PharmaCare project synopsis.

## Prototype features
- Overview dashboard with inventory KPIs and stock movement chart
- Medicine catalog: add, edit, search, category/status filters, and stock adjustment
- Batch and expiry watchlist with FEFO-oriented review
- Low-stock and near-expiry alerts
- 30-day demand estimates and reorder quantity suggestions
- Fast-/slow-moving assortment insights
- CSV inventory export
- Browser localStorage persistence for demo edits

## Run locally
Open `index.html` in a modern browser. No build tools or package installation are required.

## Publish with GitHub Pages
1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then Save.
5. Wait for the Pages deployment. The site will be published at the GitHub Pages URL shown in Settings.

## Important demo limitations
This is a frontend-only academic prototype. It uses sample inventory data, transparent heuristic demand estimates, and browser-local storage. It is not connected to a live pharmacy database or a trained AI/ML model. For production, integrate the proposed React/Node.js/Express/MongoDB backend and a Python forecasting service, with authentication, audit logs, and validated pharmacy workflows. Do not use demo forecasts as clinical or guaranteed purchasing advice.
