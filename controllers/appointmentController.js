const Appointment = require("../models/Appointment");

// Book an appointment
exports.bookAppointment = async (req, res) => {
  const { doctorId, date, time } = req.body;

  try {
    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId,
      date,
      time
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user appointments
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user._id }).populate({
      path: "doctorId",
      populate: { path: "userId", select: "name" }
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Upload document for appointment
exports.uploadDocument = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.patientId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    appointment.documentUrl = `/uploads/${req.file.filename}`;
    await appointment.save();

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
