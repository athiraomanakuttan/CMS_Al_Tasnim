import {Router} from 'express';
import mongoose from 'mongoose';
import {seoPages,emptySeo,validateSeo} from './seo.validation.js';
const schema=new mongoose.Schema({slug:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const SeoPage=mongoose.model('SeoPage',schema);
export const seoAdmin=Router(),seoPublic=Router();
seoAdmin.get('/',async(_req,res)=>{const rows=await SeoPage.find({slug:{$in:seoPages.map(p=>p.slug)}}).lean();res.json({data:seoPages.map(p=>({...p,configured:rows.some(r=>r.slug===p.slug)}))});});
async function read(slug:string){const row=await SeoPage.findOne({slug}).lean();return row?.content??emptySeo();}
seoAdmin.get('/:slug',async(req,res)=>{const page=seoPages.find(p=>p.slug===req.params.slug);if(!page){res.status(404).json({message:'Unknown page'});return;}res.json({data:{...page,seo:await read(page.slug)}});});
seoAdmin.put('/:slug',async(req,res)=>{const page=seoPages.find(p=>p.slug===req.params.slug);if(!page){res.status(404).json({message:'Unknown page'});return;}let content;try{content=validateSeo(req.body);}catch(e){res.status(400).json({message:(e as Error).message});return;}await SeoPage.findOneAndUpdate({slug:page.slug},{$set:{content}},{upsert:true,new:true});res.json({data:{...page,seo:content}});});
seoPublic.get('/:slug',async(req,res)=>{const page=seoPages.find(p=>p.slug===req.params.slug);if(!page){res.status(404).json({message:'Unknown page'});return;}res.json({data:{slug:page.slug,...await read(page.slug)}});});
