import type { Request, Response } from "express";
import { ResponseBuilder } from "../../common/responses/index.js";

export function notFoundMiddleware(req: Request, res: Response): void {
  ResponseBuilder.notFound(res, `Route ${req.method} ${req.originalUrl} not found`);
}
