// src/config/env.js

import dotenv from 'dotenv';
dotenv.config();

// These are ALL the environment variables our app needs.
// If any are missing, we crash immediately with a helpful message.
const requiredEnvVars = [
  'PORT',
  'DATABASE_URL',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
  'OPENAI_API_KEY'
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`❌ Missing required environment variable: ${envVar}`);
    process.exit(1); // Kill the process. Don't run with missing config.
  }
}

// Export a clean config object instead of using process.env everywhere.
// This gives you one place to look for all configuration.
export const config = {
  port: process.env.PORT,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  openaiApiKey: process.env.OPENAI_API_KEY,
  nodeEnv: process.env.NODE_ENV || 'development',
};