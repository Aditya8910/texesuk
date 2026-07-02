import { config } from "../../config/index.js";
import { HealthRepository } from "./health.repository.js";
import type { HealthCheckResult } from "./health.types.js";

export class HealthService {
  private readonly repository: HealthRepository;
  private readonly startTime: number;

  constructor() {
    this.repository = new HealthRepository();
    this.startTime = Date.now();
  }

  async check(): Promise<HealthCheckResult> {
    const [database, redis] = await Promise.all([
      this.repository.checkDatabase(),
      this.repository.checkRedis(),
    ]);

    const services = { database, redis };
    const unhealthyCount = Object.values(services).filter((s) => s.status === "disconnected").length;

    let status: HealthCheckResult["status"] = "healthy";
    if (unhealthyCount === Object.keys(services).length) {
      status = "unhealthy";
    } else if (unhealthyCount > 0) {
      status = "degraded";
    }

    return {
      status,
      timestamp: new Date().toISOString(),
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
      environment: config.app.env,
      version: config.app.version,
      services,
    };
  }
}
