const express = require("express");
const router = express.Router();
const { getDoctors, getDoctorById, registerDoctorProfile, getUnverifiedDoctors, verifyDoctor } = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", getDoctors);
router.get("/unverified", protect, authorize("admin"), getUnverifiedDoctors);
router.get("/:id", getDoctorById);
router.post("/profile", protect, authorize("doctor"), registerDoctorProfile);
router.put("/:id/verify", protect, authorize("admin"), verifyDoctor);

module.exports = router;
