import type { Response } from "express";
import { HTTP_STATUS } from "../constants/http.constants.js";
import type { ApiResponse, ErrorResponse, PaginationMeta } from "../types/response.types.js";

export class ResponseBuilder {
  static success<T>(res: Response, data: T, message = "Success", statusCode: number = HTTP_STATUS.OK): Response {
    const response: ApiResponse<T> = {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
      path: res.req?.originalUrl,
    };
    return res.status(statusCode).json(response);
  }

  static created<T>(res: Response, data: T, message = "Created successfully"): Response {
    return ResponseBuilder.success(res, data, message, HTTP_STATUS.CREATED);
  }

  static updated<T>(res: Response, data: T, message = "Updated successfully"): Response {
    return ResponseBuilder.success(res, data, message, HTTP_STATUS.OK);
  }

  static deleted(res: Response, message = "Deleted successfully"): Response {
    return ResponseBuilder.success(res, null, message, HTTP_STATUS.OK);
  }

  static paginated<T>(
    res: Response,
    data: T[],
    meta: PaginationMeta,
    message = "Success",
  ): Response {
    const response: ApiResponse<T[]> = {
      success: true,
      message,
      data,
      meta,
      timestamp: new Date().toISOString(),
      path: res.req?.originalUrl,
    };
    return res.status(HTTP_STATUS.OK).json(response);
  }

  static error(
    res: Response,
    message: string,
    statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    code = "INTERNAL_ERROR",
    details?: unknown,
  ): Response {
    const response: ErrorResponse = {
      success: false,
      message,
      error: { code, details },
      timestamp: new Date().toISOString(),
      path: res.req?.originalUrl,
    };
    return res.status(statusCode).json(response);
  }

  static badRequest(res: Response, message = "Bad request", details?: unknown): Response {
    return ResponseBuilder.error(res, message, HTTP_STATUS.BAD_REQUEST, "BAD_REQUEST", details);
  }

  static unauthorized(res: Response, message = "Unauthorized"): Response {
    return ResponseBuilder.error(res, message, HTTP_STATUS.UNAUTHORIZED, "UNAUTHORIZED");
  }

  static forbidden(res: Response, message = "Forbidden"): Response {
    return ResponseBuilder.error(res, message, HTTP_STATUS.FORBIDDEN, "FORBIDDEN");
  }

  static notFound(res: Response, message = "Not found"): Response {
    return ResponseBuilder.error(res, message, HTTP_STATUS.NOT_FOUND, "NOT_FOUND");
  }

  static conflict(res: Response, message = "Conflict", details?: unknown): Response {
    return ResponseBuilder.error(res, message, HTTP_STATUS.CONFLICT, "CONFLICT", details);
  }

  static internalError(res: Response, message = "Internal server error"): Response {
    return ResponseBuilder.error(res, message, HTTP_STATUS.INTERNAL_SERVER_ERROR, "INTERNAL_ERROR");
  }
}
