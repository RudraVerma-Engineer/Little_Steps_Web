const express = require("express");
const router = express.Router();
const {
  getMyProviderProfile,
  uploadVerificationDocs,
  getProviderStats,
} = require("../controllers/providerController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.get("/me", protect, authorize("provider"), getMyProviderProfile);
router.get("/stats", protect, authorize("provider"), getProviderStats);
router.post(
  "/verification-docs",
  protect,
  authorize("provider"),
  upload.array("documents", 5),
  uploadVerificationDocs
);

module.exports = router;
