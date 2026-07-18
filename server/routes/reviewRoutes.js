const express = require("express");
const router = express.Router();
const { addReview, getCenterReviews } = require("../controllers/reviewController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/center/:centerId", getCenterReviews);
router.post("/", protect, authorize("parent"), addReview);

module.exports = router;
