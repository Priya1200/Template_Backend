import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { envConfig } from './env.config';

const client = postgres(envConfig.databaseUrl);
export const db = drizzle(client);
