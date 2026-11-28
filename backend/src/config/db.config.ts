import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { Sequelize } from 'sequelize';
import { envFilePath } from './env.config';
import { databaseOptions } from './database.config';

if (existsSync(envFilePath)) {
  loadEnvFile(envFilePath);
}

// Standalone connection for migrations and seed. Nest injects its own managed connection.
export const sequelize = new Sequelize(
  databaseOptions((key) => process.env[key]),
);
