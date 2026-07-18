const express = require("express");
const router = express.Router();
const { addChild, getMyChildren, updateChild, deleteChild } = require("../controllers/childController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect, authorize("parent"));
router.get("/", getMyChildren);
router.post("/", addChild);
router.put("/:id", updateChild);
router.delete("/:id", deleteChild);

module.exports = router;
