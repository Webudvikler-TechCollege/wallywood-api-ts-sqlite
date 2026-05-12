import { Router } from 'express';
import { Authorize } from '../middleware/authMiddleware.js';
import { createRecord, deleteRecord, getRecords, getRecordsByUserId } from '../controllers/bookingController.js';

const routes = Router();
routes.get('/', getRecords);
routes.get('/byUser', Authorize, getRecordsByUserId);
routes.post('/', Authorize, createRecord);
routes.delete('/:id', Authorize, deleteRecord);

export const bookingRoutes = routes;