function forecastMedicine(m,horizonDays=30){
 const days=Number(horizonDays);if(!Number.isInteger(days)||days<1||days>365)throw new RangeError("horizonDays must be an integer between 1 and 365");
 const monthly=Math.max(0,Number(m.sales)||0),daily=monthly/30,demand=Math.ceil(daily*days),stock=Math.max(0,Number(m.stock)||0),min=Math.max(0,Number(m.min)||0);
 return{sku:m.sku,name:m.name,dailyDemand:Number(daily.toFixed(2)),expectedDemand:demand,stock,daysOfCover:daily>0?Math.floor(stock/daily):null,suggestedOrder:Math.max(0,demand+min-stock),confidence:"baseline",method:"monthly-sales-rate",horizonDays:days};
}
function forecastCatalog(medicines,days=30){const items=medicines.map(m=>forecastMedicine(m,days));return{horizonDays:days,totalExpectedDemand:items.reduce((s,x)=>s+x.expectedDemand,0),itemsNeedingReorder:items.filter(x=>x.suggestedOrder>0).length,items:items.sort((a,b)=>b.suggestedOrder-a.suggestedOrder)}}
module.exports={forecastMedicine,forecastCatalog};
