const express=require("express");
const Medicine=require("../models/Medicine");
const {forecastCatalog}=require("../services/forecast");
const router=express.Router();
router.post("/trend",async(req,res,next)=>{try{
 const {history,horizonDays=30,stock=0,minimum=0}=req.body;
 if(!Array.isArray(history)||history.length<3||history.length>36||history.some(x=>!Number.isFinite(Number(x))||Number(x)<0))return res.status(400).json({error:"history must contain 3 to 36 non-negative monthly values"});
 for(const [key,value] of [["stock",stock],["minimum",minimum]])if(!Number.isInteger(Number(value))||Number(value)<0)return res.status(400).json({error:key+" must be a non-negative whole number"});
 if(!Number.isInteger(Number(horizonDays))||Number(horizonDays)<1||Number(horizonDays)>365)return res.status(400).json({error:"horizonDays must be an integer from 1 to 365"});
 const base=(process.env.ML_SERVICE_URL||"http://127.0.0.1:8001").replace(/\\/+$/,"");
 const response=await fetch(base+"/forecast",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({history:history.map(Number),horizon_days:Number(horizonDays),stock:Number(stock),minimum:Number(minimum)}),signal:AbortSignal.timeout(5000)});
 const result=await response.json();if(!response.ok)return res.status(response.status).json({error:result.detail||"Forecast service rejected the request"});
 res.json(result);
}catch(e){if(e.name==="TimeoutError"||e.name==="AbortError")return res.status(504).json({error:"Forecast service timed out"});if(e.cause||e.name==="TypeError")return res.status(503).json({error:"Forecast service unavailable. Start the Python service on port 8001."});next(e)}});
router.get("/",async(req,res,next)=>{try{
 const days=req.query.days===undefined?30:Number(req.query.days);
 if(!Number.isInteger(days)||days<1||days>365)return res.status(400).json({error:"days must be an integer from 1 to 365"});
 const medicines=await Medicine.find({active:true}).lean();
 res.json({...forecastCatalog(medicines,days),disclaimer:"Baseline estimate from monthly sales, not trained machine learning or a purchasing guarantee."});
}catch(e){next(e)}});
module.exports=router;
