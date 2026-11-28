const mongoose=require("mongoose");
const schema=new mongoose.Schema({
 medicine:{type:mongoose.Schema.Types.ObjectId,ref:"Medicine",required:true,index:true},
 medicineName:{type:String,required:true,trim:true},sku:{type:String,required:true,trim:true,uppercase:true},
 type:{type:String,enum:["received","sale","waste","adjustment","opening"],required:true},
 quantity:{type:Number,required:true,validate:Number.isInteger},stockAfter:{type:Number,required:true,min:0,validate:Number.isInteger},
 note:{type:String,trim:true,maxlength:160,default:""},reference:{type:String,trim:true,maxlength:100,default:""}
},{timestamps:true});
schema.index({createdAt:-1});
module.exports=mongoose.model("StockMovement",schema);
