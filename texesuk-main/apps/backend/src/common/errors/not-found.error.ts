import { HTTP_STATUS } from "../constants/http.constants.js";
import { ApplicationError } from "./application.error.js";

export class NotFoundError extends ApplicationError {
  constructor(resource = "Resource", id?: string | number) {
    const message = id ? `${resource} with id '${id}' not found` : `${resource} not found`;
    super(message, HTTP_STATUS.NOT_FOUND, "NOT_FOUND_ERROR", true);
  }
}
