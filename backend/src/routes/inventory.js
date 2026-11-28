const express=require("express");
const mongoose=require("mongoose");
const Medicine=require("../models/Medicine");
const StockMovement=require("../models/StockMovement");
const router=express.Router();
function validate(b,partial=false){
 const req=["name","sku","stock","min","cost","expiry"];
 for(const k of req)if(!partial&&(b[k]===undefined||b[k]===null||b[k]===""))return "Missing required field: "+k;
 for(const k of ["stock","min","sales"])if(b[k]!==undefined&&(!Number.isInteger(Number(b[k]))||Number(b[k])<0))return k+" must be a non-negative whole number";
 if(b.cost!==undefined&&(!Number.isFinite(Number(b.cost))||Number(b.cost)<0))return "cost must be non-negative";
 if(b.expiry!==undefined&&Number.isNaN(Date.parse(b.expiry)))return "expiry must be a valid date";
 if(b.name!==undefined&&String(b.name).trim().length>160)return "name is too long";
 if(b.sku!==undefined&&String(b.sku).trim().length>60)return "SKU is too long";
 return null;
}
router.get("/",async(req,res,next)=>{try{
 const page=Math.max(1,parseInt(req.query.page,10)||1),limit=Math.min(200,Math.max(1,parseInt(req.query.limit,10)||100)),filter={active:true};
 if(req.query.category)filter.category=String(req.query.category);
 if(req.query.q){const q=String(req.query.q).slice(0,80).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");filter.$or=[{name:{$regex:q,$options:"i"}},{sku:{$regex:q,$options:"i"}}]}
 let items=await Medicine.find(filter).sort({name:1}).skip((page-1)*limit).limit(limit).lean();
 if(req.query.status==="low")items=items.filter(m=>m.stock<=m.min);
 if(req.query.status==="healthy")items=items.filter(m=>m.stock>m.min&&!(m.stock>m.min*3&&m.sales<60));
 if(req.query.status==="over")items=items.filter(m=>m.stock>m.min*3&&m.sales<60);
 res.json({items,page,limit});
}catch(e){next(e)}});
router.get("/:id",async(req,res,next)=>{try{const item=await Medicine.findOne({_id:req.params.id,active:true}).lean();if(!item)return res.status(404).json({error:"Medicine not found"});res.json(item)}catch(e){next(e)}});
router.post("/",async(req,res,next)=>{try{
 const error=validate(req.body);if(error)return res.status(400).json({error});
 const item=await Medicine.create({...req.body,name:String(req.body.name).trim(),sku:String(req.body.sku).trim().toUpperCase(),stock:Number(req.body.stock),min:Number(req.body.min),cost:Number(req.body.cost),sales:Number(req.body.sales||0)});
 if(item.stock>0)await StockMovement.create({medicine:item._id,medicineName:item.name,sku:item.sku,type:"opening",quantity:item.stock,stockAfter:item.stock,note:"Opening inventory"});
 res.status(201).json(item);
}catch(e){next(e)}});
router.patch("/:id",async(req,res,next)=>{const session=await mongoose.startSession();try{
 const error=validate(req.body,true);if(error)return res.status(400).json({error});
 const allowed=["name","sku","category","stock","min","cost","sales","batch","expiry"],update=Object.fromEntries(Object.entries(req.body).filter(([k])=>allowed.includes(k)));
 if(update.sku)update.sku=String(update.sku).trim().toUpperCase();
 let item;
 await session.withTransaction(async()=>{
  const before=await Medicine.findOne({_id:req.params.id,active:true}).session(session);
  if(!before)return;
  const oldStock=before.stock;
  item=await Medicine.findOneAndUpdate({_id:req.params.id,active:true},update,{new:true,runValidators:true,session});
  if(item&&update.stock!==undefined&&Number(update.stock)!==oldStock)await StockMovement.create([{medicine:item._id,medicineName:item.name,sku:item.sku,type:"adjustment",quantity:item.stock-oldStock,stockAfter:item.stock,note:"Stock updated through medicine edit/API sync"}],{session});
 });
 if(!item)return res.status(404).json({error:"Medicine not found"});res.json(item);
}catch(e){next(e)}finally{await session.endSession()}});
router.delete("/:id",async(req,res,next)=>{try{const item=await Medicine.findOneAndUpdate({_id:req.params.id,active:true},{active:false},{new:true});if(!item)return res.status(404).json({error:"Medicine not found"});res.json({message:"Medicine archived",id:item._id})}catch(e){next(e)}});
module.exports=router;
