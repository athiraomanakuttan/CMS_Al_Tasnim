import {Router} from 'express';
import mongoose from 'mongoose';
import {check,media,type Shape} from '../home/home.routes.js';
export const capabilityShapes:Record<string,Shape> = {
  "hero": {
    "image": "image",
    "heading": "text",
    "subHeading": "text"
  },
  "integratedCapabilities": {
    "sectionLabel": "text",
    "mainHeading": "text",
    "description": "longText",
    "cards": [
      {
        "number": "number",
        "heading": "text",
        "image": "image",
        "items": [
          {
            "text": "text"
          }
        ]
      }
    ]
  },
  "projectSupport": {
    "mainHeading": "text",
    "tabs": [
      {
        "icon": "image",
        "tabName": "text",
        "image": "image",
        "heading": "text",
        "description": "longText"
      }
    ]
  },
  "resources": {
    "mainHeading": "text",
    "description": "longText",
    "cards": [
      {
        "icon": "image",
        "heading": "text",
        "description": "longText"
      }
    ]
  },
  "operationalCapacity": {
    "mainHeading": "text",
    "groups": [
      {
        "groupHeading": "text",
        "cards": [
          {
            "heading": "text",
            "highlightValue": "text",
            "subHeading": "optionalText",
            "descriptionHeading": "optionalText",
            "description": "optionalText"
          }
        ],
        "footerDescription": "optionalText"
      }
    ],
    "highlightValue": "text",
    "highlightDescription": "text"
  }
};
const keys=Object.keys(capabilityShapes);
const schema=new mongoose.Schema({key:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const CapabilitiesSection=mongoose.model('CapabilitiesSection',schema);
async function load(){const rows=await CapabilitiesSection.find({key:{$in:keys}}).lean();return Object.fromEntries(keys.map(key=>[key,rows.find(r=>r.key===key)?.content??null]));}
export function sortCapabilityContent(data:Record<string,any>){
  const section=data.integratedCapabilities;
  return {...data,integratedCapabilities:section?{...section,cards:[...section.cards].sort((a,b)=>a.number-b.number)}:null};
}
export const capabilitiesAdmin=Router(),capabilitiesPublic=Router();
capabilitiesAdmin.get('/',async(_req,res)=>{res.json({data:await load()});});
capabilitiesAdmin.put('/:key',async(req,res)=>{const key=req.params.key;if(!keys.includes(key)){res.status(404).json({message:'Unknown section'});return;}let content;try{content=check(req.body,capabilityShapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await CapabilitiesSection.findOneAndUpdate({key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
capabilitiesPublic.get('/',async(_req,res)=>{res.json({data:media(sortCapabilityContent(await load()))});});
