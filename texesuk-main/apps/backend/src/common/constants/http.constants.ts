export const HTTP_STATUS = {
  OK: 200 as number,
  CREATED: 201 as number,
  NO_CONTENT: 204 as number,
  BAD_REQUEST: 400 as number,
  UNAUTHORIZED: 401 as number,
  FORBIDDEN: 403 as number,
  NOT_FOUND: 404 as number,
  CONFLICT: 409 as number,
  UNPROCESSABLE_ENTITY: 422 as number,
  INTERNAL_SERVER_ERROR: 500 as number,
} as const;

export const HTTP_METHODS = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
} as const;
