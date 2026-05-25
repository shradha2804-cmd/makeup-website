import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import packageRoutes from "./routes/packageRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import router from "./routes/UserRoutes.js";


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });
console.log("KEY:", process.env.RAZORPAY_KEY_ID);
app.use(cors());
app.use(express.json());
app.use("/uploads",express.static("uploads"));

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/api/packages", packageRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/users",router);
const PORT = process.env.PORT || 2000;

app.listen(PORT,()=>{
 console.log("Server running on port "+PORT)
});