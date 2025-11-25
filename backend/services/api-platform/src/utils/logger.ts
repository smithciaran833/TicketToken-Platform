interface Logger {
  info(message: string, meta?: object): void;
  error(message: string, meta?: object): void;
  warn(message: string, meta?: object): void;
  debug(message: string, meta?: object): void;
}

class SimpleLogger implements Logger {
  info(message: string, meta?: object): void {
    if (process.env.NODE_ENV !== 'production') {
      logger.info(`[INFO] ${message}`, meta || undefined);
    }
  }

  error(message: string, meta?: object): void {
    logger.error(`[ERROR] ${message}`, meta || undefined);
  }

  warn(message: string, meta?: object): void {
    if (process.env.NODE_ENV !== 'production') {
      logger.warn(`[WARN] ${message}`, meta || undefined);
    }
  }

  debug(message: string, meta?: object): void {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[DEBUG] ${message}`, meta || undefined);
    }
  }
}

export const logger = new SimpleLogger();
