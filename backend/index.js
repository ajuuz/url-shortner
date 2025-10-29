import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import router from "./routes/route.js";
import cors from "cors";
import { rateLimiterMiddleware } from "./middleware/rateLimiter.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiterMiddleware);

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

mongoose
  .connect(process.env.DB_LOCAL_URL)
  .then(() => console.log("mongodb connected"))
  .catch((error) => console.log(error));

app.use("/", router);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  return res.status(statusCode).json({ success: false, message });
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log("running on port, ", PORT));
