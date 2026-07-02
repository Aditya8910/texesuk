import type { Request, Response, NextFunction } from "express";
import { ResponseBuilder } from "../../common/responses/index.js";
import { ApplicationError } from "../../common/errors/index.js";

export abstract class BaseController {
  protected abstract handleRequest(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void>;

  execute = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.handleRequest(req, res, next);
    } catch (error) {
      if (error instanceof ApplicationError) {
        ResponseBuilder.error(
          res,
          error.message,
          error.statusCode,
          error.code,
          error.details,
        );
        return;
      }
      next(error);
    }
  };
}
