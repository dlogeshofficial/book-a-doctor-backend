const express = require("express");
const router = express.Router();
const { bookAppointment, getMyAppointments } = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, bookAppointment);
router.get("/my-appointments", protect, getMyAppointments);

module.exports = router;
