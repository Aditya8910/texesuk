import { HTTP_STATUS } from "../constants/http.constants.js";
import { ApplicationError } from "./application.error.js";

export class AuthorizationError extends ApplicationError {
  constructor(message = "Insufficient permissions") {
    super(message, HTTP_STATUS.FORBIDDEN, "AUTHORIZATION_ERROR", true);
  }
}
