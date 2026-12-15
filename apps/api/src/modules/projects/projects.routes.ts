import {Router} from 'express';
import mongoose from 'mongoose';
import {check,media,type Shape} from '../home/home.routes.js';
export const projectShapes:Record<string,Shape> = {
  "hero": {
    "image": "image",
    "heading": "text",
    "subHeading": "text"
  },
  "miningInfrastructure": {
    "sectionLabel": "text",
    "heading": "text",
    "description": "longText",
    "image": "image",
    "highlightValue": "text",
    "highlightDescription": "text"
  },
  "developmentScope": {
    "mainHeading": "text",
    "items": [
      {
        "number": "number",
        "heading": "text",
        "description": "longText"
      }
    ]
  },
  "caseStudies": {
    "sectionLabel": "text",
    "mainHeading": "text",
    "subHeading": "text",
    "description": "longText",
    "projectDetails": [
      {
        "heading": "text",
        "description": "longText"
      }
    ],
    "glanceHeading": "text",
    "highlights": [
      {
        "highlightValue": "text",
        "highlightDescription": "longText"
      }
    ],
    "referenceDescription": "longText"
  },
  "trackRecord": {
    "sectionLabel": "text",
    "mainHeading": "text",
    "subHeading": "text",
    "description": "longText",
    "cards": [
      {
        "number": "number",
        "heading": "text",
        "description": "longText"
      }
    ],
    "projects": [
      {
        "tabName": "text",
        "image": "image",
        "imageHighlightValue": "text",
        "imageHighlightDescription": "text",
        "location": "text",
        "commodities": "text",
        "ourRole": "optionalText",
        "description": "longText",
        "statistics": [
          {
            "heading": "text",
            "value": "text"
          }
        ],
        "detailedDescriptionHeading": "optionalText",
        "detailedDescription": "optionalText"
      }
    ]
  }
};
const keys=Object.keys(projectShapes);
const schema=new mongoose.Schema({key:{type:String,required:true,unique:true},content:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
const ProjectsSection=mongoose.model('ProjectsSection',schema);
async function load(){const rows=await ProjectsSection.find({key:{$in:keys}}).lean();return Object.fromEntries(keys.map(key=>[key,rows.find(r=>r.key===key)?.content??null]));}
export function sortProjectContent(data:Record<string,any>){const sorted=(items:any[])=>[...items].sort((a,b)=>a.number-b.number);return {...data,developmentScope:data.developmentScope?{...data.developmentScope,items:sorted(data.developmentScope.items)}:null,trackRecord:data.trackRecord?{...data.trackRecord,cards:sorted(data.trackRecord.cards)}:null};}
export const projectsAdmin=Router(),projectsPublic=Router();
projectsAdmin.get('/',async(_req,res)=>{res.json({data:await load()});});
projectsAdmin.put('/:key',async(req,res)=>{const key=req.params.key;if(!keys.includes(key)){res.status(404).json({message:'Unknown section'});return;}let content;try{content=check(req.body,projectShapes[key]);}catch(e){res.status(400).json({message:(e as Error).message});return;}await ProjectsSection.findOneAndUpdate({key},{$set:{content}},{upsert:true,new:true});res.json({data:content});});
projectsPublic.get('/',async(_req,res)=>{res.json({data:media(sortProjectContent(await load()))});});
