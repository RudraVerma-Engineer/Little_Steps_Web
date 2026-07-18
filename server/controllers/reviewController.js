const Review = require("../models/Review");
const Center = require("../models/Center");
const Booking = require("../models/Booking");

const addReview = async (req, res, next) => {
  try {
    const { centerId, bookingId, rating, comment } = req.body;

    const booking = await Booking.findOne({ _id: bookingId, parent: req.user._id, status: "completed" });
    if (!booking) {
      return res.status(400).json({
        success: false,
        message: "You can only review centers after a completed booking",
      });
    }

    const review = await Review.create({
      parent: req.user._id,
      center: centerId,
      booking: bookingId,
      rating,
      comment,
    });

    const stats = await Review.aggregate([
      { $match: { center: booking.center } },
      { $group: { _id: "$center", avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);

    if (stats[0]) {
      await Center.findByIdAndUpdate(centerId, {
        rating: Math.round(stats[0].avgRating * 10) / 10,
        reviewCount: stats[0].count,
      });
    }

    res.status(201).json({ success: true, review });
  } catch (error) {
    next(error);
  }
};

const getCenterReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ center: req.params.centerId })
      .populate("parent", "fullName profileImage")
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    next(error);
  }
};

module.exports = { addReview, getCenterReviews };
