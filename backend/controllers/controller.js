import url from "../models/url.js";
import { nanoid } from "nanoid";
import { errorHandler } from "../utils/error.js";
import { ERROR_MESSAGES, HTTP_STATUS } from "../utils/enums.js";

export const shortenUrl = async (req, res, next) => {
  try {
    console.log("shortening");
    const { longUrl } = req.body;
    const createdByIp = req.ip;
    const existing = await url.findOne({ longUrl });
    if (existing) {
      return res.json({
        shortUrl: `${req.protocol}://${req.get("host")}/${existing.shortId}`,
        shortId: existing.shortId,
      });
    }

    const shortId = nanoid(8);
    const newUrl = new url({
      shortId,
      longUrl,
      createdByIp,
    });

    await newUrl.save();
    res.status(HTTP_STATUS.CREATED).json({
      shortUrl: `${req.protocol}://${req.get("host")}/${shortId}`,
      shortId,
    });
  } catch (error) {
    console.log(error);
    next(
      errorHandler(
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
        ERROR_MESSAGES.SERVER_ERROR
      )
    );
  }
};

export const clickUrl = async (req, res, next) => {
  try {
    console.log("clicked");
    const { shortId } = req.params;
    const urlDoc = await url.findOne({ shortId });

    if (!urlDoc)
      return next(
        errorHandler(HTTP_STATUS.NOT_FOUND, ERROR_MESSAGES.NOT_FOUND)
      );

    urlDoc.clickCount += 1;
    urlDoc.lastClickedAt = new Date();
    await urlDoc.save();

    res.redirect(urlDoc.longUrl);
  } catch (err) {
    console.error("Redirect error:", err);
    next(
      errorHandler(
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
        ERROR_MESSAGES.SERVER_ERROR
      )
    );
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const createdByIp = req.ip;
    const urls = await url.find({ createdByIp }).sort({ lastClickedAt: -1 });

    return res.status(HTTP_STATUS.OK).json({ success: true, urls });
  } catch (error) {
    console.error("get Analytics:", err);
    next(
      errorHandler(
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
        ERROR_MESSAGES.SERVER_ERROR
      )
    );
  }
};

export const healthChecker = (req, res, next) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date(),
    message: "Server is healthy",
  });
};
