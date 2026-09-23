import { Router } from 'express';
import { getRecords } from '../controllers/genreController.js';

const routes = Router();
routes.get('/', getRecords);

export const genreRoutes = routes;