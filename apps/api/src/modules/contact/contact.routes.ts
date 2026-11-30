import {Router} from 'express';
import mongoose from 'mongoose';
import {check,media,type Shape} from '../home/home.routes.js';
const schema=new mongoose.Schema({key:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const ContactSection=mongoose.model('ContactSection',schema);
export const contactShapes:Record<string,Shape>={
 banner:{image:'image',heading:'text'},
 getInTouch:{heading:'text',image:'image',companyName:'text',location:'text',email:'text',website:'text',contactNumber:'text'},
 enquiry:{heading:'text',subHeading:'text',location:'text',telephone:'text',email:'text',website:'text'},
 whatWeCanHelpWith:{items:[{label:'text'}]}
};
const keys=Object.keys(contactShapes);
async function load(){const rows=await ContactSection.find({key:{$in:keys}}).lean();return Object.fromEntries(keys.map(k=>[k,rows.find(r=>r.key===k)?.content??(k==='whatWeCanHelpWith'?{items:[]}:null)]));}
export const contactAdmin=Router(),contactPublic=Router();
contactAdmin.get('/',async(_req,res)=>{res.json({data:await load()});});
contactAdmin.put('/:key',async(req,res)=>{const key=req.params.key;if(!keys.includes(key)){res.status(404).json({message:'Unknown section'});return;}let content;try{content=check(req.body,contactShapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await ContactSection.findOneAndUpdate({key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
contactPublic.get('/',async(_req,res)=>{res.json({data:media(await load())});});
