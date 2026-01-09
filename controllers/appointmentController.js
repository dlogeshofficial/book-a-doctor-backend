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
