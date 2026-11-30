import "dotenv/config";
import { app } from "./app.js";
import { connectDatabase } from "./config/database.js";
async function start(){ if(process.env.MONGODB_URI) await connectDatabase(process.env.MONGODB_URI); const port=Number(process.env.PORT ?? 4000); app.listen(port,process.env.ENABLE_LOCAL_ADMIN === "true" ? "127.0.0.1" : "0.0.0.0",()=>console.log(`API listening on ${port}`)); }
start().catch(error=>{console.error(error);process.exit(1);});
