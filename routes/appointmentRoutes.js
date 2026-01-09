const express = require("express");
const router = express.Router();
const { bookAppointment, getMyAppointments, uploadDocument } = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/", protect, bookAppointment);
router.get("/my-appointments", protect, getMyAppointments);
router.post("/:id/upload", protect, upload.single("document"), uploadDocument);

module.exports = router;
