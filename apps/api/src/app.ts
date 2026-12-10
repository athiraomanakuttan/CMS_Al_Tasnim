import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import {IMAGE_SIZE_ERROR} from "./utils/image-limits.js";
import { uploadDir } from "./modules/home/home.routes.js";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { publicSpec } from "./docs/public.js";
import { publicRouter } from "./routes/public.js";
import { adminRouter } from "./routes/admin.js";
export const app = express();
app.use(cors({credentials:true,origin:[process.env.CMS_ORIGIN ?? "http://localhost:5173",process.env.PUBLIC_SITE_ORIGIN ?? "http://localhost:3000"]}));
app.use("/uploads",express.static(uploadDir,{setHeaders:res=>res.setHeader("X-Content-Type-Options","nosniff")}));
app.use(express.json({limit:"1mb"}));
app.get("/health",(_req,res)=>{res.json({status:"ok"});});
app.use("/api/v1/public",publicRouter);
app.use("/api/v1/admin",adminRouter);
app.use("/docs",swaggerUi.serve,swaggerUi.setup(publicSpec));
if(process.env.NODE_ENV==='production'){
  const cmsDir=fileURLToPath(new URL('../../cms/dist/',import.meta.url));
  app.use(express.static(cmsDir));
  app.get(/^(?!\/(?:api|uploads|docs|health)(?:\/|$)).*/, (req,res,next)=>{if(!req.accepts('html')||/\.[^/]+$/.test(req.path)){next();return;}res.sendFile(resolve(cmsDir,'index.html'));});
}
app.use((_req,res)=>{res.status(404).json({message:"Not found"});});

app.use((err: unknown,_req: express.Request,res: express.Response,_next: express.NextFunction)=>{if((err as {type?:string})?.type==='entity.too.large'){res.status(413).json({message:_req.path.endsWith('/home/upload')?IMAGE_SIZE_ERROR:'Request body exceeds the 1 MB limit'});return;}console.error(err);res.status(500).json({message:"Server error"});});
