
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,

  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,

  INTERNAL_SERVER_ERROR: 500,
};

export const ERROR_MESSAGES = {
  GENERIC: "Something went wrong. Please try again later.",
  VALIDATION_FAILED: "Validation failed for the provided data.",
  AUTH_REQUIRED: "Authentication required.",
  FORBIDDEN: "You do not have permission to perform this action.",
  NOT_FOUND: "Short URL not found.",
  ALREADY_EXISTS: "Resource already exists.",
  INVALID_URL: "Provided URL is invalid.",
  INVALID_URL_NOT_REACHABLE: "Provided URL is not reachable.",
  MALFORMED_REQUEST: "Malformed request.",
  SERVER_ERROR:"Server error"
};

export const SUCCESS_MESSAGES = {
  CREATED: "Resource created successfully.",
  DELETED: "Resource deleted successfully.",
  UPDATED: "Resource updated successfully.",
};


