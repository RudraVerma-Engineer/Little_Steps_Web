const Booking = require("../models/Booking");
const Center = require("../models/Center");
const Provider = require("../models/Provider");
const Notification = require("../models/Notification");

const calculateAmount = (center, bookingType, startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1);

  if (bookingType === "hourly") return center.pricing.hourly;
  if (bookingType === "daily") return center.pricing.daily * days;
  if (bookingType === "monthly") return center.pricing.monthly;
  return 0;
};

// @desc Parent creates a booking
const createBooking = async (req, res, next) => {
  try {
    const { centerId, children, bookingType, startDate, endDate, startTime, endTime, notes } = req.body;

    const center = await Center.findById(centerId);
    if (!center || !center.isActive) {
      return res.status(404).json({ success: false, message: "Center not found or inactive" });
    }
    if (center.availableCapacity <= 0) {
      return res.status(400).json({ success: false, message: "This center has no available capacity" });
    }

    const amount = calculateAmount(center, bookingType, startDate, endDate);

    const booking = await Booking.create({
      parent: req.user._id,
      provider: center.provider,
      center: center._id,
      children,
      bookingType,
      startDate,
      endDate,
      startTime,
      endTime,
      amount,
      notes,
    });

    const provider = await Provider.findById(center.provider);
    await Notification.create({
      user: provider.user,
      title: "New booking request",
      message: `A new booking request was made for ${center.centerName}`,
      type: "booking",
    });

    res.status(201).json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ parent: req.user._id })
      .populate("center", "centerName address photos")
      .populate("children", "name age")
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    next(error);
  }
};

const getProviderBookings = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    const bookings = await Booking.find({ provider: provider._id })
      .populate("parent", "fullName email phone")
      .populate("center", "centerName")
      .populate("children", "name age")
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    next(error);
  }
};

// @desc Provider accepts/rejects a booking
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ["confirmed", "rejected", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const provider = await Provider.findOne({ user: req.user._id });
    const booking = await Booking.findOne({ _id: req.params.id, provider: provider._id });
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    const wasConfirmed = booking.status === "confirmed";
    booking.status = status;
    await booking.save();

    const center = await Center.findById(booking.center);
    if (status === "confirmed" && !wasConfirmed) {
      center.availableCapacity = Math.max(0, center.availableCapacity - 1);
      await center.save();
    }
    if ((status === "cancelled" || status === "rejected") && wasConfirmed) {
      center.availableCapacity += 1;
      await center.save();
    }

    await Notification.create({
      user: booking.parent,
      title: `Booking ${status}`,
      message: `Your booking for ${center.centerName} was ${status}`,
      type: "booking",
    });

    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

// @desc Parent cancels their own booking
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, parent: req.user._id });
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }
    booking.status = "cancelled";
    await booking.save();
    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus,
  cancelBooking,
};
