import { rateLimit } from "express-rate-limit";

export const rateLimiterMiddleware = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  message: "Too many requests, please try again after a minute.",
  standardHeaders: true,
  legacyHeaders: false,
});

export const redirectLimiterMiddleware = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 3,
  message: "Too many requests, slow down.",
  standardHeaders: true,
  legacyHeaders: false,

  keyGenerator: (req) => {
    return `${req.ip}-${req.params.shortId}`;
  },
});
