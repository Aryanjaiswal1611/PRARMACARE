from math import sqrt
from statistics import mean

def forecast(history, horizon_days=30, stock=0, minimum=0):
    if not isinstance(history, list) or len(history) < 3:
        raise ValueError("Provide at least 3 monthly sales values")
    if any(isinstance(x, bool) or not isinstance(x, (int, float)) or x < 0 for x in history):
        raise ValueError("Sales history must contain non-negative numbers")
    if not isinstance(horizon_days, int) or not 1 <= horizon_days <= 365:
        raise ValueError("horizon_days must be an integer from 1 to 365")
    if not isinstance(stock, int) or stock < 0 or not isinstance(minimum, int) or minimum < 0:
        raise ValueError("stock and minimum must be non-negative integers")
    n=len(history); xs=list(range(n)); xbar=mean(xs); ybar=mean(history)
    denom=sum((x-xbar)**2 for x in xs)
    slope=sum((x-xbar)*(y-ybar) for x,y in zip(xs,history))/denom
    intercept=ybar-slope*xbar
    predicted_month=max(0.0,intercept+slope*n)
    daily=predicted_month/30
    expected=int(round(daily*horizon_days))
    suggested=max(0,expected+minimum-stock)
    residuals=[y-(intercept+slope*x) for x,y in zip(xs,history)]
    rmse=sqrt(mean([r*r for r in residuals]))
    cv=rmse/max(ybar,1)
    confidence="low" if n<6 or cv>0.5 else "medium" if n<12 or cv>0.2 else "high"
    return {"method":"linear-regression-trend","historyMonths":n,"nextMonthEstimate":round(predicted_month,2),"dailyDemand":round(daily,2),"horizonDays":horizon_days,"expectedDemand":expected,"stock":stock,"minimum":minimum,"daysOfCover":int(stock/daily) if daily>0 else None,"suggestedOrder":suggested,"confidence":confidence,"warning":"Trend estimate from user-supplied historical sales; validate against real demand before ordering."}
