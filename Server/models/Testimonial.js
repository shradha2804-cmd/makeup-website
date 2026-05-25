import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
{
name: String,
review: String,
rating: Number,
image: String
},
{ timestamps: true }
);

export default mongoose.model("Testimonial", testimonialSchema);