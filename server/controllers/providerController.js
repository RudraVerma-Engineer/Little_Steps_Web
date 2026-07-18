const Provider = require("../models/Provider");
const Center = require("../models/Center");
const Booking = require("../models/Booking");

// Get current provider's profile
const getMyProviderProfile = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id }).populate(
      "user",
      "fullName email phone profileImage"
    );
    if (!provider) {
      return res.status(404).json({ success: false, message: "Provider profile not found" });
    }
    res.json({ success: true, provider });
  } catch (error) {
    next(error);
  }
};

const uploadVerificationDocs = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    if (!provider) {
      return res.status(404).json({ success: false, message: "Provider profile not found" });
    }

    const files = (req.files || []).map((f) => `/uploads/${f.filename}`);
    provider.verificationDocuments.push(...files);
    provider.verificationStatus = "pending";
    await provider.save();

    res.json({ success: true, provider });
  } catch (error) {
    next(error);
  }
};

// Provider dashboard summary
const getProviderStats = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    if (!provider) {
      return res.status(404).json({ success: false, message: "Provider profile not found" });
    }

    const centers = await Center.find({ provider: provider._id });
    const centerIds = centers.map((c) => c._id);

    const totalBookings = await Booking.countDocuments({ provider: provider._id });
    const pendingBookings = await Booking.countDocuments({ provider: provider._id, status: "pending" });
    const confirmedBookings = await Booking.countDocuments({ provider: provider._id, status: "confirmed" });

    const revenueAgg = await Booking.aggregate([
      { $match: { provider: provider._id, paymentStatus: "paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    res.json({
      success: true,
      stats: {
        totalCenters: centers.length,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        revenue: revenueAgg[0]?.total || 0,
        verificationStatus: provider.verificationStatus,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyProviderProfile, uploadVerificationDocs, getProviderStats };
