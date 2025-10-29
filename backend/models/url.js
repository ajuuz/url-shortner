// models/Url.js
import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  shortId: {
    type: String,
    required: true,
    unique: true,
  },
  longUrl: {
    type: String,
    required: true,
  },
  clickCount: {
    type: Number,
    default: 0,
  },
  lastClickedAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  createdByIp: {
    type: String,
  },
});
urlSchema.index({ createdAt: -1 });

const url= mongoose.model("Url", urlSchema);
export default url;