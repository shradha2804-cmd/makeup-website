import Booking from "../models/Booking.js";
import Razorpay from "razorpay";

// ✅ PAYMENT ORDER
export const createPaymentOrder = async (req, res) => {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "booking_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json(order);

  } catch (err) {
    console.log("RAZORPAY ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const existingBooking = await Booking.findOne({
      date: req.body.date,
      status: { $ne: "Cancelled" }
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "This date is already booked"
      });
    }

    const booking = new Booking({
      ...req.body,
      paymentStatus: "Paid",
      status: "Confirmed",
      refundStatus: "Not Requested"   // ✅ ADD THIS
    });

    await booking.save();
    res.json(booking);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ ADMIN → ALL BOOKINGS
export const getBookings = async (req, res) => {
  try {
    const data = await Booking.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ USER → THEIR BOOKINGS
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      email: req.params.email
    });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ UPDATE BOOKING
export const updateBooking = async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ CANCEL BOOKING (WITH 4 DAYS RULE)
// CANCEL + REFUND BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Already cancelled check
    if (booking.status === "Cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    const today = new Date();
    const bookingDate = new Date(booking.date);

    const diffTime = bookingDate - today;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    // ❌ Restrict cancel
    if (diffDays < 4) {
      return res.status(400).json({
        message: "You can cancel only before 4 days of appointment",
      });
    }

    // ✅ CANCEL
    booking.status = "Cancelled";

    // ✅ REFUND (only if paid)
    if (booking.paymentStatus === "Paid" && booking.razorpay_payment_id) {
      try {
        const refund = await razorpay.payments.refund(
          booking.razorpay_payment_id,
          {
            amount: booking.amount * 100,
          }
        );

        booking.paymentStatus = "Refunded";
        booking.refundId = refund.id;
      } catch (err) {
        console.log("Refund error:", err);
        return res.status(500).json({
          message: "Booking cancelled but refund failed",
        });
      }
    }

    await booking.save();

    res.json({
      message: "Booking cancelled & refund processed",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ NEW → REQUEST REFUND
export const requestRefund = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status !== "Cancelled") {
      return res.status(400).json({
        message: "Cancel booking first before requesting refund"
      });
    }

    if (booking.paymentStatus !== "Paid") {
      return res.status(400).json({
        message: "No payment found for refund"
      });
    }

    if (booking.refundStatus === "Requested") {
      return res.status(400).json({
        message: "Refund already requested"
      });
    }

    booking.refundStatus = "Requested";
    await booking.save();

    res.json({ message: "Refund requested successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};