import "dotenv/config";
import { app } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { ensureAdmin } from "./modules/auth/auth.js";
async function start(){const uri=process.env.MONGODB_URI;if(!uri)throw Error('MONGODB_URI is required');await connectDatabase(uri);await ensureAdmin();const port=Number(process.env.PORT??4000);app.listen(port,process.env.HOST??(process.env.NODE_ENV==='production'?'0.0.0.0':'127.0.0.1'),()=>console.log(`API listening on ${port}`));}
start().catch(error=>{console.error(error);process.exit(1);});
