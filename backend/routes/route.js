import express from "express";
import {
  shortenUrl,
  clickUrl,
  getAnalytics,
} from "../controllers/controller.js";
import { redirectLimiterMiddleware } from "../middleware/rateLimiter.js";
import { isValidUrl } from "../middleware/validator.js";

const router = express.Router();

router.post("/shorten", isValidUrl, shortenUrl);

router.get("/analytics", getAnalytics);

router.get("/:shortId", redirectLimiterMiddleware, clickUrl);

export default router;
