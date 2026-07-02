import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../../lib/env.js";
import { AuthenticationError } from "../../common/errors/index.js";
import type { TokenPayload } from "../../modules/auth/auth.types.js";

export function authenticateMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    next(new AuthenticationError());
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    req.userId = payload.userId;
    req.userRole = payload.role;
    next();
  } catch {
    next(new AuthenticationError("Invalid or expired token"));
  }
}
