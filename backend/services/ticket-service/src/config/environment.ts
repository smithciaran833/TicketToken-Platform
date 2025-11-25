import { Logger } from '@nestjs/common';

const logger = new Logger('Environment');

const requiredEnvVars = [
  'NODE_ENV',
  'JWT_SECRET',
  'DATABASE_URL',
  'REDIS_URL',
  'SOLANA_RPC_URL',
  'SOLANA_PROGRAM_ID'
];

const optionalEnvVars = [
  'PORT',
  'CORS_ORIGIN',
  'SMTP_HOST',
  'SMTP_PORT'
];

export function validateEnvironment(): void {
  const missingVars: string[] = [];
  const weakVars: string[] = [];

  // Check required variables
  for (const varName of requiredEnvVars) {
    const value = process.env[varName];
    if (!value) {
      missingVars.push(varName);
    } else {
      // Validate specific formats
      if (varName === 'JWT_SECRET' && value.length < 32) {
        weakVars.push(`${varName} (should be at least 32 characters)`);
      }
      if (varName === 'DATABASE_URL' && !value.startsWith('postgresql://')) {
        weakVars.push(`${varName} (should be a PostgreSQL connection string)`);
      }
      if (varName === 'REDIS_URL' && !value.startsWith('redis://')) {
        weakVars.push(`${varName} (should be a Redis connection string)`);
      }
    }
  }

  // Report missing variables
  if (missingVars.length > 0) {
    const errorMessage = `Missing required environment variables: ${missingVars.join(', ')}`;
    logger.error(errorMessage);
    throw new Error(errorMessage);
  }

  // Report weak configurations
  if (weakVars.length > 0) {
    logger.warn(`Weak environment configurations: ${weakVars.join(', ')}`);
  }

  // Check optional variables
  const missingOptional = optionalEnvVars.filter(varName => !process.env[varName]);
  if (missingOptional.length > 0) {
    logger.log(`Optional environment variables not set: ${missingOptional.join(', ')}`);
  }

  logger.log('✅ Environment validation completed successfully');
}

// Validate on import
validateEnvironment();
