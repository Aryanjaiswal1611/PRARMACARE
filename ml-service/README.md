# PharmaCare trend forecast microservice
Optional Python FastAPI service for a linear-regression trend forecast from user-supplied monthly sales.

```bash
cd ml-service
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```

Health: `GET http://localhost:8001/health`
Forecast: `POST http://localhost:8001/forecast`

Example body:
```json
{"history":[50,60,70,80],"horizon_days":30,"stock":40,"minimum":20}
```

The model uses a simple linear trend; confidence is a rough residual-based indicator, not a guarantee. Use adequate, representative sales history and review outputs before making purchase decisions.
