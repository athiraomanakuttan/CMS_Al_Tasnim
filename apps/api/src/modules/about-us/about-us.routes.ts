import {Router} from 'express';
import mongoose from 'mongoose';
import {check,media,type Shape} from '../home/home.routes.js';
const card:Shape={icon:'image',heading:'text',description:'text'};
const shapes:Record<string,Shape>={
 hero:{image:'image',heading:'text',subHeading:'text'},
 capabilities:{mainHeading:'text',title:'text',description:'text',image:'image'},
 visionMission:{visionDescription:'text',missionDescription:'text',images:['image']},
 values:{mainHeading:'text',cards:[card]},
 whyUs:{mainHeading:'text',subHeading:'text',cards:[{...card,highlightValue:'text',highlightDescription:'text'}]}
};
const keys=Object.keys(shapes);
const schema=new mongoose.Schema({key:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const AboutUsSection=mongoose.model('AboutUsSection',schema);
async function load(){const rows=await AboutUsSection.find({key:{$in:keys}}).lean();return Object.fromEntries(keys.map(key=>[key,rows.find(r=>r.key===key)?.content??null]));}
export const aboutUsAdmin=Router(),aboutUsPublic=Router();
aboutUsAdmin.get('/',async(_req,res)=>{res.json({data:await load()});});
aboutUsAdmin.put('/:key',async(req,res)=>{const key=req.params.key;if(!Object.hasOwn(shapes,key)){res.status(404).json({message:'Unknown section'});return;}let content;try{content=check(req.body,shapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await AboutUsSection.findOneAndUpdate({key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
aboutUsPublic.get('/',async(_req,res)=>{res.json({data:media(await load())});});
