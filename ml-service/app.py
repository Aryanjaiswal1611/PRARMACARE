from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from forecast_model import forecast

app=FastAPI(title="PharmaCare Trend Forecast Service",version="1.0.0")
class ForecastRequest(BaseModel):
    history:list[float]=Field(min_length=3,max_length=36)
    horizon_days:int=Field(default=30,ge=1,le=365)
    stock:int=Field(default=0,ge=0)
    minimum:int=Field(default=0,ge=0)
@app.get("/health")
def health():
    return {"status":"ok","service":"pharmacare-forecast"}
@app.post("/forecast")
def run_forecast(payload:ForecastRequest):
    try:
        return forecast(payload.history,payload.horizon_days,payload.stock,payload.minimum)
    except ValueError as error:
        raise HTTPException(status_code=400,detail=str(error))
