import { HTTP_STATUS } from "../constants/http.constants.js";
import { ApplicationError } from "./application.error.js";

export class ConflictError extends ApplicationError {
  constructor(message = "Resource already exists", details?: unknown) {
    super(message, HTTP_STATUS.CONFLICT, "CONFLICT_ERROR", true, details);
  }
}
