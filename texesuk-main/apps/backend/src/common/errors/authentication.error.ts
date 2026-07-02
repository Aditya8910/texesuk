import { HTTP_STATUS } from "../constants/http.constants.js";
import { ApplicationError } from "./application.error.js";

export class AuthenticationError extends ApplicationError {
  constructor(message = "Authentication required") {
    super(message, HTTP_STATUS.UNAUTHORIZED, "AUTHENTICATION_ERROR", true);
  }
}
