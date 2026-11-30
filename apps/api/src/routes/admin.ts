import { Router } from "express";
export const adminRouter = Router();
// Deny access until authentication and authorization are implemented.
adminRouter.use((_req,res)=>{res.status(503).json({message:"Admin API not enabled"});});
