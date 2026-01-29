import app from './app';
import { connectDatabase } from './config/database';
import { config } from './config/env';

const startServer = async () => {
  await connectDatabase();

  app.listen(config.port, () => {
    console.info(`🚀 Resume Builder API ready on port ${config.port}`);
  });
};

startServer().catch((error) => {
  console.error('Fatal error while starting the server', error);
  process.exit(1);
});
