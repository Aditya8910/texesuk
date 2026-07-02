export interface HealthCheckResult {
  status: "healthy" | "degraded" | "unhealthy";
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  services: {
    database: ServiceStatus;
    redis: ServiceStatus;
  };
}

export interface ServiceStatus {
  status: "connected" | "disconnected" | "not_configured";
  latency: number;
}
