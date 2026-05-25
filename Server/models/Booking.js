import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: String,
  packageType: String,
  image: String,   // ✅ ONLY THIS (simple)
  message: String,
  status: { type: String, default: "Pending" },
  paymentStatus: { type: String, default: "Pending" },
refundStatus: {
  type: String,
  default: "Not Requested"
}
});

export default mongoose.model("Booking", bookingSchema);