const express = require("express");
const router = express.Router();
const { getDoctors, getDoctorById, registerDoctorProfile } = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.post("/profile", protect, authorize("doctor"), registerDoctorProfile);

module.exports = router;
