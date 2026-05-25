import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
  title: String,
  category: String,
  image: String
});

export default mongoose.model("Gallery", gallerySchema);