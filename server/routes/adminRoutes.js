const express = require("express");
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers,
  toggleUserActive,
  getAllProviders,
  updateProviderVerification,
  getAllCentersAdmin,
  getAllBookingsAdmin,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect, authorize("admin"));
router.get("/stats", getDashboardStats);
router.get("/users", getAllUsers);
router.put("/users/:id/toggle-active", toggleUserActive);
router.get("/providers", getAllProviders);
router.put("/providers/:id/verify", updateProviderVerification);
router.get("/centers", getAllCentersAdmin);
router.get("/bookings", getAllBookingsAdmin);

module.exports = router;
