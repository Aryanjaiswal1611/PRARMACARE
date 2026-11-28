const express=require("express");
const mongoose=require("mongoose");
const Medicine=require("../models/Medicine");
const StockMovement=require("../models/StockMovement");
const router=express.Router();
router.get("/",async(req,res,next)=>{try{
 const page=Math.max(1,parseInt(req.query.page,10)||1),limit=Math.min(200,Math.max(1,parseInt(req.query.limit,10)||50)),filter={};
 if(req.query.sku)filter.sku=String(req.query.sku).trim().toUpperCase();
 const [items,total]=await Promise.all([StockMovement.find(filter).sort({createdAt:-1}).skip((page-1)*limit).limit(limit).lean(),StockMovement.countDocuments(filter)]);
 res.json({items,page,limit,total});
}catch(e){next(e)}});
router.post("/",async(req,res,next)=>{
 const {medicineId,type,quantity,note="",reference=""}=req.body;
 if(!mongoose.isValidObjectId(medicineId))return res.status(400).json({error:"Valid medicineId is required"});
 if(!["received","sale","waste","adjustment"].includes(type))return res.status(400).json({error:"Unsupported movement type"});
 if(!Number.isInteger(Number(quantity))||Number(quantity)===0)return res.status(400).json({error:"quantity must be a non-zero whole number"});
 if(String(note).length>160||String(reference).length>100)return res.status(400).json({error:"note or reference is too long"});
 const session=await mongoose.startSession();
 try{
  let result;
  await session.withTransaction(async()=>{
   const medicine=await Medicine.findOne({_id:medicineId,active:true}).session(session);
   if(!medicine)throw Object.assign(new Error("Medicine not found"),{status:404});
   const q=Math.abs(Number(quantity)),delta=type==="received"?q:type==="sale"||type==="waste"?-q:Number(quantity);
   if(medicine.stock+delta<0)throw Object.assign(new Error("Movement would make stock negative"),{status:409});
   medicine.stock+=delta;await medicine.save({session});
   const [movement]=await StockMovement.create([{medicine:medicine._id,medicineName:medicine.name,sku:medicine.sku,type,quantity:delta,stockAfter:medicine.stock,note:String(note).trim(),reference:String(reference).trim()}],{session});
   result={medicine,movement};
  });
  res.status(201).json(result);
 }catch(e){if(e.status)return res.status(e.status).json({error:e.message});next(e)}
 finally{await session.endSession()}
});
module.exports=router;
