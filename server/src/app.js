import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordsRouter } from './routes/records.js';
import { summaryRouter } from './routes/summary.js';
import { errorHandler } from './middleware/errors.js';
const clientDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');
export const app = express();
app.use(express.json({ limit: '100kb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/summary', summaryRouter);
app.use('/api', recordsRouter);
app.use(express.static(clientDir));
app.get('/{*path}', (req, res, next) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ message: 'Endpoint not found' });
  res.sendFile(path.join(clientDir, 'index.html'), error => { if (error) next(error); });
});
app.use(errorHandler);
