import { HTTP_STATUS } from "../constants/http.constants.js";
import { ApplicationError } from "./application.error.js";

export class ValidationError extends ApplicationError {
  constructor(message = "Validation failed", details?: unknown) {
    super(message, HTTP_STATUS.BAD_REQUEST, "VALIDATION_ERROR", true, details);
  }
}
