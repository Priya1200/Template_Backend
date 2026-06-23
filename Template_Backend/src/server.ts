import app from './app';
import { envConfig } from './configs/env.config';
import { logger } from './logger/logger';
import { db } from './configs/db.config';
import { sql } from 'drizzle-orm';

const startServer = async () => {
  try {
    // Database connection check
    await db.execute(sql`SELECT 1`);
    logger.info('Database connected effectively');

    app.listen(envConfig.port, () => {
      logger.info(`Server is running on port ${envConfig.port}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
