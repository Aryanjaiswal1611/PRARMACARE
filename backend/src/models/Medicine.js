const mongoose = require("mongoose");
const schema = new mongoose.Schema({
 name:{type:String,required:true,trim:true,maxlength:160},
 sku:{type:String,required:true,trim:true,uppercase:true,maxlength:60,unique:true,index:true},
 category:{type:String,required:true,trim:true,maxlength:80,default:"Other"},
 stock:{type:Number,required:true,min:0,validate:Number.isInteger},
 min:{type:Number,required:true,min:0,validate:Number.isInteger},
 cost:{type:Number,required:true,min:0},
 sales:{type:Number,required:true,min:0,validate:Number.isInteger,default:0},
 batch:{type:String,trim:true,maxlength:100,default:""},
 expiry:{type:Date,required:true},
 active:{type:Boolean,default:true}
},{timestamps:true});
schema.index({name:"text",sku:"text",category:"text"});
module.exports=mongoose.model("Medicine",schema);
