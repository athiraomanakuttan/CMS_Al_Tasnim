import { Router } from 'express';
import { menuPublic } from '../modules/menus/menu.routes.js';
export const publicRouter = Router();
publicRouter.use('/menus',menuPublic);
