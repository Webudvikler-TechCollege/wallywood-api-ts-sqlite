import { Router } from 'express';
import { getRecordById, getRecordBySlug, getRecords } from '../controllers/posterController.js';

const routes = Router();
routes.get('/', getRecords);
routes.get('/bySlug/:slug', getRecordBySlug);
routes.get('/byId/:id', getRecordById);

export const posterRoutes = routes;