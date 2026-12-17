import {seoPublic} from '../modules/seo/seo.routes.js';
import {capabilitiesPublic} from '../modules/capabilities/capabilities.routes.js';
import {projectsPublic} from '../modules/projects/projects.routes.js';
import {aboutUsPublic} from '../modules/about-us/about-us.routes.js';
import {footerPublic} from '../modules/footer/footer.routes.js';
import {newsPublic} from '../modules/news/news.routes.js';
import { servicePublic } from '../modules/service/service.routes.js';
import { contactPublic } from '../modules/contact/contact.routes.js';
import { homePublic } from '../modules/home/home.routes.js';
import { Router } from 'express';
import { menuPublic } from '../modules/menus/menu.routes.js';
export const publicRouter = Router();
publicRouter.use('/menus',menuPublic);
publicRouter.use('/home',homePublic);

publicRouter.use('/contact',contactPublic);
publicRouter.use('/services',servicePublic);

publicRouter.use('/news',newsPublic);

publicRouter.use('/footer',footerPublic);

publicRouter.use('/about-us',aboutUsPublic);

publicRouter.use('/projects',projectsPublic);

publicRouter.use('/capabilities',capabilitiesPublic);

publicRouter.use('/seo',seoPublic);
