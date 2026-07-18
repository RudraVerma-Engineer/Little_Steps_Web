const express = require("express");
const router = express.Router();
const {
  createCenter,
  updateCenter,
  deleteCenter,
  searchCenters,
  getCenterById,
  getMyCenters,
} = require("../controllers/centerController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.get("/", searchCenters);
router.get("/mine", protect, authorize("provider"), getMyCenters);
router.get("/:id", getCenterById);
router.post("/", protect, authorize("provider"), upload.array("photos", 8), createCenter);
router.put("/:id", protect, authorize("provider"), upload.array("photos", 8), updateCenter);
router.delete("/:id", protect, authorize("provider"), deleteCenter);

module.exports = router;
