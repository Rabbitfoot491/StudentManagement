import { app } from './app.js';
import { config } from './config.js';
import { connectDatabase, disconnectDatabase } from './db.js';
if (process.env.SEED_DEMO_DATA === 'true') await import('./seed/run.js');
await connectDatabase();
const server = app.listen(config.port, () => console.log('Student Hub listening on ' + config.port));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  }));
}
