import { prisma } from "../../lib/prisma.js";
import type { ServiceStatus } from "./health.types.js";

export class HealthRepository {
  async checkDatabase(): Promise<ServiceStatus> {
    try {
      const start = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      return { status: "connected", latency: Date.now() - start };
    } catch {
      return { status: "disconnected", latency: 0 };
    }
  }

  async checkRedis(): Promise<ServiceStatus> {
    // Redis health check will be implemented when Redis client is added
    return { status: "not_configured", latency: 0 };
  }
}
