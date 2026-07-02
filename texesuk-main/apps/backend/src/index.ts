import "./lib/env.js";
import { app } from "./app.js";
import { config } from "./config/index.js";
import { connectDatabase, disconnectDatabase } from "./lib/prisma.js";
import { logger } from "./lib/logger/index.js";

async function bootstrap(): Promise<void> {
  try {
    await connectDatabase();

    const server = app.listen(config.app.port, () => {
      logger.info(`Server running on port ${config.app.port} [${config.app.env}]`);
    });

    const shutdown = async (signal: string) => {
      logger.info(`${signal} received. Starting graceful shutdown...`);
      server.close(async () => {
        await disconnectDatabase();
        logger.info("Server shut down gracefully");
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    logger.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
}

bootstrap();
