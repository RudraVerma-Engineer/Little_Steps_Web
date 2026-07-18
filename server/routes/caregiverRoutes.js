const express = require("express");
const router = express.Router();
const {
  addCaregiver,
  getCaregiversByCenter,
  deleteCaregiver,
} = require("../controllers/caregiverController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.get("/center/:centerId", getCaregiversByCenter);
router.post("/", protect, authorize("provider"), upload.single("photo"), addCaregiver);
router.delete("/:id", protect, authorize("provider"), deleteCaregiver);

module.exports = router;
