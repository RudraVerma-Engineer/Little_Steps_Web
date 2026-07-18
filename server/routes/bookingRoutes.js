const express = require("express");
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking,
} = require("../controllers/bookingController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.post("/", protect, authorize("parent"), createBooking);
router.get("/mine", protect, authorize("parent"), getMyBookings);
router.put("/:id/cancel", protect, authorize("parent"), cancelBooking);

router.get("/provider", protect, authorize("provider"), getProviderBookings);
router.put("/:id/status", protect, authorize("provider"), updateBookingStatus);

module.exports = router;
