import express from "express";
import {
  cancelBooking,
  createBooking,
  getBookings,
  getUserBookings,
  updateBooking,
  createPaymentOrder,
  requestRefund
} from "../controller/bookingController.js";

const router = express.Router();

// 💳 Razorpay Order
router.post("/create-order", createPaymentOrder);

// 📦 Booking APIs
router.post("/", createBooking);
router.get("/", getBookings);
router.get("/user/:email", getUserBookings);
router.put("/:id", updateBooking);
router.put("/cancel/:id", cancelBooking);
router.put("/refund/:id", requestRefund);
export default router;