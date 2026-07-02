import type { Request, Response, NextFunction } from "express";
import { ApplicationError } from "../../common/errors/index.js";
import { ResponseBuilder } from "../../common/responses/index.js";
import { logger } from "../../lib/logger/index.js";

export function errorHandlerMiddleware(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  logger.error({ err, requestId: req.requestId }, "Unhandled error");

  if (err instanceof ApplicationError) {
    ResponseBuilder.error(res, err.message, err.statusCode, err.code, err.details);
    return;
  }

  ResponseBuilder.internalError(res);
}
