# PharmaCare — Smart Pharmacy Inventory

A browser-based project prototype for AI-assisted pharmacy inventory management.

## Features
- Inventory dashboard with KPIs and stock health
- Medicine search, category filters, add/edit stock, and quantity updates
- Batch expiry monitoring and low-stock alerts
- Demand forecast and reorder suggestions (transparent demo heuristics)
- Assortment insights for fast/slow-moving medicines
- CSV export and local browser persistence

## Run
Open `index.html` in a modern browser. No build step is needed.

## Demo limitations
This first frontend prototype stores changes in the browser's localStorage and uses seeded sample data plus explainable heuristic estimates. It is not connected to a live database or a trained ML model. Production integration can replace the demo data layer with the synopsis' React/Node/Express/MongoDB/Python stack.
