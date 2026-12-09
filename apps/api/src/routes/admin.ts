import {footerAdmin} from '../modules/footer/footer.routes.js';
import {newsAdmin} from '../modules/news/news.routes.js';
import { serviceAdmin } from '../modules/service/service.routes.js';
import { contactAdmin } from '../modules/contact/contact.routes.js';
import { homeAdmin } from '../modules/home/home.routes.js';
import { Router } from 'express';
import { menuAdmin } from '../modules/menus/menu.routes.js';
export const adminRouter = Router();
// Temporary local development access only. Replace with authentication before deployment.
adminRouter.use((req,res,next)=>{if(process.env.NODE_ENV==='production'||process.env.ENABLE_LOCAL_ADMIN!=='true'||!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress??'')){res.status(403).json({message:'Local admin access disabled'});return;}next();});
adminRouter.use('/menus',menuAdmin);
adminRouter.use('/home',homeAdmin);

adminRouter.use('/contact',contactAdmin);
adminRouter.use('/services',serviceAdmin);

adminRouter.use('/news',newsAdmin);

adminRouter.use('/footer',footerAdmin);
