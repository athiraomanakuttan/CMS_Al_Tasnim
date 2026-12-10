import { Router } from 'express';
import mongoose from 'mongoose';
import { check, media, type Shape } from '../home/home.routes.js';
const slugs=['service-1','service-2','service-3','service-4'];
const pair:Shape={heading:'text',description:'text'};
const shapes:Record<string,Shape>={hero:{image:'image',heading:'text',subHeading:'text'},whatWeDo:{...pair,image:'image',cards:[{number:'number',image:'image',...pair}]},ourCapabilities:{...pair,cards:[{number:'number',...pair}],additionalCards:[{...pair,subHeading:'text'}]}};
const schema=new mongoose.Schema({slug:{type:String,required:true,enum:slugs},key:{type:String,required:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
schema.index({slug:1,key:1},{unique:true});
const ServiceSection=mongoose.model('ServiceSection',schema);
async function load(slug:string){const rows=await ServiceSection.find({slug}).lean();return Object.fromEntries(Object.keys(shapes).map(key=>[key,rows.find(r=>r.key===key)?.content??null]));}
export function sortedSection(content:any){return content?{...content,cards:[...content.cards].sort((a,b)=>a.number-b.number)}:null;}
export const serviceAdmin=Router(),servicePublic=Router();
serviceAdmin.get('/:slug',async(req,res)=>{const slug=req.params.slug;if(!slugs.includes(slug)){res.status(404).json({message:'Unknown service'});return;}res.json({data:await load(slug)});});
serviceAdmin.put('/:slug/:key',async(req,res)=>{const {slug,key}=req.params;if(!slugs.includes(slug)||!Object.keys(shapes).includes(key)){res.status(404).json({message:'Unknown service or section'});return;}let content;try{content=check(req.body,shapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await ServiceSection.findOneAndUpdate({slug,key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
servicePublic.get('/:slug',async(req,res)=>{const slug=req.params.slug;if(!slugs.includes(slug)){res.status(404).json({message:'Unknown service'});return;}const data=await load(slug);res.json({data:media({slug,hero:data.hero,whatWeDo:sortedSection(data.whatWeDo),ourCapabilities:sortedSection(data.ourCapabilities)})});});
