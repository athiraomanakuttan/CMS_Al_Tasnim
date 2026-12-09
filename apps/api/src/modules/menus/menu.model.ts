import mongoose from 'mongoose';
const child = new mongoose.Schema({name:{type:String,required:true},url:{type:String,required:true},description:{type:String,default:''},image:{type:String,default:''}}, {_id:false});
const schema = new mongoose.Schema({name:{type:String,required:true},description:{type:String,default:''},url:{type:String,default:''},type:{type:String,enum:['single','submenu'],required:true},submenus:{type:[child],default:[]}}, {timestamps:true});
export const Menu = mongoose.model('Menu',schema);
