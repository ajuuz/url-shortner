import { ERROR_MESSAGES, HTTP_STATUS } from "../utils/enums.js";
import { errorHandler } from "../utils/error.js";

export const isValidUrl = async (req, res, next) => {
  const { longUrl } = req.body;
  try {
    console.log("is valid");
    console.log(longUrl);
    new URL(longUrl);
  } catch (error) {
    console.log("jlsfkd");
    return next(
      errorHandler(HTTP_STATUS.BAD_REQUEST, ERROR_MESSAGES.INVALID_URL)
    );
  }

  try {
    const response = await fetch(longUrl, { method: "HEAD", timeOut: 5000 });
    if (!response.ok) {
      return next(
        errorHandler(
          HTTP_STATUS.BAD_REQUEST,
          ERROR_MESSAGES.INVALID_URL_NOT_REACHABLE
        )
      );
    }

    next();
  } catch (err) {
    console.log(err);
    return next(
      errorHandler(
        HTTP_STATUS.BAD_REQUEST,
        ERROR_MESSAGES.INVALID_URL_NOT_REACHABLE
      )
    );
  }
};
