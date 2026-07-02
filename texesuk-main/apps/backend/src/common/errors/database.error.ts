import { HTTP_STATUS } from "../constants/http.constants.js";
import { ApplicationError } from "./application.error.js";

export class DatabaseError extends ApplicationError {
  constructor(message = "Database operation failed", details?: unknown) {
    super(message, HTTP_STATUS.INTERNAL_SERVER_ERROR, "DATABASE_ERROR", true, details);
  }
}
