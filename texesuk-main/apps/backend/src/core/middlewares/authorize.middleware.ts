import type { Request, Response, NextFunction } from "express";
import { AuthorizationError } from "../../common/errors/index.js";

type Role = string;

export function authorizeMiddleware(...roles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.userRole) {
      next(new AuthorizationError());
      return;
    }

    if (roles.length > 0 && !roles.includes(req.userRole)) {
      next(new AuthorizationError());
      return;
    }

    next();
  };
}
