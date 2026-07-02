import type { Request, Response, NextFunction } from "express";
import { BaseController } from "../../core/base/base.controller.js";
import { HealthService } from "./health.service.js";
import { ResponseBuilder } from "../../common/responses/index.js";

export class HealthController extends BaseController {
  private readonly service: HealthService;

  constructor() {
    super();
    this.service = new HealthService();
  }

  protected async handleRequest(_req: Request, res: Response, _next: NextFunction): Promise<void> {
    const result = await this.service.check();
    const statusCode = result.status === "healthy" ? 200 : 503;
    ResponseBuilder.success(res, result, result.status, statusCode);
  }
}
