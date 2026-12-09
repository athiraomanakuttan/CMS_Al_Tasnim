import {Router} from 'express';
import mongoose from 'mongoose';
import {check,media,type Shape} from '../home/home.routes.js';
const schema=new mongoose.Schema({key:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const FooterSection=mongoose.model('FooterSection',schema);
const shapes:Record<string,Shape>={branding:{logo:'image',description:'text'},linkGroups:{items:[{heading:'text',links:[{name:'text',url:'url'}]}]},socialMedia:{heading:'text',items:[{name:'text',icon:'image',url:'url'}]},copyright:{text:'text'}};
async function load(){const rows=await FooterSection.find({key:{$in:Object.keys(shapes)}}).lean();return Object.fromEntries(Object.keys(shapes).map(key=>[key,rows.find(r=>r.key===key)?.content??(key==='linkGroups'?{items:[]}:null)]));}
export const footerAdmin=Router(),footerPublic=Router();
footerAdmin.get('/',async(_req,res)=>{res.json({data:await load()});});
footerAdmin.put('/:key',async(req,res)=>{const key=req.params.key;if(!Object.hasOwn(shapes,key)){res.status(404).json({message:'Unknown section'});return;}let content;try{content=check(req.body,shapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await FooterSection.findOneAndUpdate({key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
footerPublic.get('/',async(_req,res)=>{res.json({data:media(await load())});});
