import { defineConfig } from 'drizzle-kit';
import { envConfig } from './src/configs/env.config';

export default defineConfig({
  schema: './src/app/**/*.schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: envConfig.databaseUrl || '',
  },
});
