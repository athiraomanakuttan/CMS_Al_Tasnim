import "dotenv/config";
import { app } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { ensureAdmin } from "./modules/auth/auth.js";
import {cloudConfig} from './utils/cloudinary.js';
async function start(){cloudConfig();if(process.env.NODE_ENV==='production'&&(!process.env.CMS_ORIGIN||!process.env.PUBLIC_MEDIA_BASE_URL))throw Error('Set CMS_ORIGIN and PUBLIC_MEDIA_BASE_URL for production');const uri=process.env.MONGODB_URI;if(!uri)throw Error('MONGODB_URI is required');await connectDatabase(uri);await ensureAdmin();const port=Number(process.env.PORT??4000);app.listen(port,process.env.HOST??(process.env.NODE_ENV==='production'?'0.0.0.0':'127.0.0.1'),()=>console.log(`API listening on ${port}`));}
start().catch(error=>{console.error(error);process.exit(1);});
