const User = require("../models/User");
const Provider = require("../models/Provider");
const Center = require("../models/Center");
const Booking = require("../models/Booking");
const Notification = require("../models/Notification");

const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalParents, totalProviders, totalCenters, totalBookings, pendingVerifications] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "parent" }),
        User.countDocuments({ role: "provider" }),
        Center.countDocuments(),
        Booking.countDocuments(),
        Provider.countDocuments({ verificationStatus: "pending" }),
      ]);

    const revenueAgg = await Booking.aggregate([
      { $match: { paymentStatus: "paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalParents,
        totalProviders,
        totalCenters,
        totalBookings,
        pendingVerifications,
        totalRevenue: revenueAgg[0]?.total || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const { role, page = 1, limit = 20 } = req.query;
    const filter = role ? { role } : {};
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      User.countDocuments(filter),
    ]);

    res.json({ success: true, users, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (error) {
    next(error);
  }
};

const toggleUserActive = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

const getAllProviders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { verificationStatus: status } : {};
    const providers = await Provider.find(filter).populate("user", "fullName email phone").sort({ createdAt: -1 });
    res.json({ success: true, providers });
  } catch (error) {
    next(error);
  }
};

const updateProviderVerification = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    if (!["approved", "rejected", "pending"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const provider = await Provider.findById(req.params.id);
    if (!provider) return res.status(404).json({ success: false, message: "Provider not found" });

    provider.verificationStatus = status;
    provider.verificationNote = note || "";
    await provider.save();

    await Notification.create({
      user: provider.user,
      title: "Verification update",
      message: `Your provider account was ${status}${note ? ": " + note : ""}`,
      type: "verification",
    });

    res.json({ success: true, provider });
  } catch (error) {
    next(error);
  }
};

const getAllCentersAdmin = async (req, res, next) => {
  try {
    const centers = await Center.find()
      .populate({ path: "provider", populate: { path: "user", select: "fullName email" } })
      .sort({ createdAt: -1 });
    res.json({ success: true, centers });
  } catch (error) {
    next(error);
  }
};

const getAllBookingsAdmin = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("parent", "fullName email")
      .populate("center", "centerName")
      .sort({ createdAt: -1 })
      .limit(200);
    res.json({ success: true, bookings });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  toggleUserActive,
  getAllProviders,
  updateProviderVerification,
  getAllCentersAdmin,
  getAllBookingsAdmin,
};
