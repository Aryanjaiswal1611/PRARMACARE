const express=require("express");
const Medicine=require("../models/Medicine");
const {forecastCatalog}=require("../services/forecast");
const router=express.Router();
router.get("/",async(req,res,next)=>{try{
 const days=req.query.days===undefined?30:Number(req.query.days);
 if(!Number.isInteger(days)||days<1||days>365)return res.status(400).json({error:"days must be an integer from 1 to 365"});
 const medicines=await Medicine.find({active:true}).lean();
 res.json({...forecastCatalog(medicines,days),disclaimer:"Baseline estimate from monthly sales, not trained machine learning or a purchasing guarantee."});
}catch(e){next(e)}});
module.exports=router;
