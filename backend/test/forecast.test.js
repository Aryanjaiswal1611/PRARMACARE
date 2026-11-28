const test=require("node:test");
const assert=require("node:assert/strict");
const {forecastMedicine,forecastCatalog}=require("../src/services/forecast");
test("computes expected demand and reorder amount",()=>{const x=forecastMedicine({name:"Demo",sku:"D1",sales:90,stock:20,min:15},30);assert.equal(x.expectedDemand,90);assert.equal(x.suggestedOrder,85);assert.equal(x.daysOfCover,6)});
test("zero sales avoids division by zero",()=>{const x=forecastMedicine({name:"Zero",sku:"D2",sales:0,stock:8,min:5},30);assert.equal(x.expectedDemand,0);assert.equal(x.daysOfCover,null);assert.equal(x.suggestedOrder,0)});
test("rejects out-of-range horizon",()=>{assert.throws(()=>forecastMedicine({sales:2},0),RangeError);assert.throws(()=>forecastMedicine({sales:2},366),RangeError)});
test("catalog totals demand and reorder count",()=>{const x=forecastCatalog([{name:"A",sku:"A",sales:30,stock:0,min:10},{name:"B",sku:"B",sales:0,stock:100,min:5}],30);assert.equal(x.totalExpectedDemand,30);assert.equal(x.itemsNeedingReorder,1)});
