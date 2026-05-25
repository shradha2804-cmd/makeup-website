import mongoose from "mongoose";

const packageSchema = new mongoose.Schema({
  title: String,
  price: String,
  duration: String,
  images: [String], // ✅ CHANGED
  features: [String],
  offer: String
});

const Package = mongoose.model("Package", packageSchema);

export default Package;