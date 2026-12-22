import { Router } from 'express';
import { getSummary } from '../services/summary.js';
export const summaryRouter = Router();
summaryRouter.get('/', async (req, res) => res.json(await getSummary()));
