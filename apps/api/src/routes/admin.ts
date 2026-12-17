import {seoAdmin} from '../modules/seo/seo.routes.js';
import {capabilitiesAdmin} from '../modules/capabilities/capabilities.routes.js';
import {projectsAdmin} from '../modules/projects/projects.routes.js';
import {aboutUsAdmin} from '../modules/about-us/about-us.routes.js';
import {authRouter,checkAdminOrigin,requireAdmin} from '../modules/auth/auth.js';
import {footerAdmin} from '../modules/footer/footer.routes.js';
import {newsAdmin} from '../modules/news/news.routes.js';
import { serviceAdmin } from '../modules/service/service.routes.js';
import { contactAdmin } from '../modules/contact/contact.routes.js';
import { homeAdmin } from '../modules/home/home.routes.js';
import { Router } from 'express';
import { menuAdmin } from '../modules/menus/menu.routes.js';
export const adminRouter = Router();
adminRouter.use(checkAdminOrigin);
adminRouter.use('/auth',authRouter);
adminRouter.use(requireAdmin);
adminRouter.use('/menus',menuAdmin);
adminRouter.use('/home',homeAdmin);

adminRouter.use('/contact',contactAdmin);
adminRouter.use('/services',serviceAdmin);

adminRouter.use('/news',newsAdmin);

adminRouter.use('/footer',footerAdmin);

adminRouter.use('/about-us',aboutUsAdmin);

adminRouter.use('/projects',projectsAdmin);

adminRouter.use('/capabilities',capabilitiesAdmin);

adminRouter.use('/seo',seoAdmin);
