import { Router } from 'express';
import { Authorize } from '../middleware/authMiddleware.js';
import { createRecord, deleteRecord, getRecords, getRecordsByUserId, updateRecord } from '../controllers/reviewController.js';

const routes = Router();
routes.get('/', getRecords);
routes.get('/byUser', Authorize, getRecordsByUserId);
routes.post('/', Authorize, createRecord);
routes.put('/:id', Authorize, updateRecord);
routes.delete('/:id', Authorize, deleteRecord);

export const reviewRoutes = routes;