import {Router} from 'express';
import mongoose from 'mongoose';
import {check,media,type Shape} from '../home/home.routes.js';
import {publicNews} from './news-format.js';
const schema=new mongoose.Schema({key:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const NewsSection=mongoose.model('NewsSection',schema);
const shapes:Record<string,Shape>={hero:{heading:'text',subHeading:'text',image:'image'},news:{items:[{date:'date',heading:'text',description:'longText',image:'image'}]}};
async function load(){const rows=await NewsSection.find({key:{$in:Object.keys(shapes)}}).lean();return {hero:rows.find(r=>r.key==='hero')?.content??null,news:rows.find(r=>r.key==='news')?.content??{items:[]}};}
export const newsAdmin=Router(),newsPublic=Router();
newsAdmin.get('/',async(_req,res)=>{res.json({data:await load()});});
newsAdmin.put('/:key',async(req,res)=>{const key=req.params.key;if(!Object.hasOwn(shapes,key)){res.status(404).json({message:'Unknown section'});return;}let content;try{content=check(req.body,shapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await NewsSection.findOneAndUpdate({key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
newsPublic.get('/',async(_req,res)=>{const data=await load();res.json({data:media({...data,news:{items:publicNews(data.news.items)}})});});
