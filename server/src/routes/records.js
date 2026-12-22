import { Router } from 'express';
import { resources } from '../resources.js';
import { AppError } from '../domain/errors.js';
import { listRecords, saveRecord, removeRecord } from '../services/records.js';
export const recordsRouter = Router();
recordsRouter.param('resource', (req, res, next, name) => {
  if (!Object.hasOwn(resources, name)) return next(new AppError(404, 'Unknown resource'));
  next();
});
recordsRouter.get('/:resource', async (req, res) => res.json(await listRecords(req.params.resource)));
recordsRouter.post('/:resource', async (req, res) => res.status(201).json(await saveRecord(req.params.resource, req.body)));
recordsRouter.patch('/:resource/:id', async (req, res) => res.json(await saveRecord(req.params.resource, req.body, req.params.id)));
recordsRouter.delete('/:resource/:id', async (req, res) => {
  await removeRecord(req.params.resource, req.params.id);
  res.status(204).end();
});
