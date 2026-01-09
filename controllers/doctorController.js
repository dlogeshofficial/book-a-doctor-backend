const Doctor = require("../models/Doctor");
const User = require("../models/User");

// Get all verified doctors
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isVerified: true }).populate("userId", "name email");
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single doctor profile
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate("userId", "name email");
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: "Doctor not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Register as a doctor (Requires auth)
exports.registerDoctorProfile = async (req, res) => {
  const { specialization, experience, bio, availability } = req.body;

  try {
    const doctorExists = await Doctor.findOne({ userId: req.user._id });
    if (doctorExists) {
      return res.status(400).json({ message: "Doctor profile already exists" });
    }

    const doctor = await Doctor.create({
      userId: req.user._id,
      specialization,
      experience,
      bio,
      availability
    });

    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get unverified doctors
exports.getUnverifiedDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isVerified: false }).populate("userId", "name email");
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Verify doctor
exports.verifyDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (doctor) {
      doctor.isVerified = true;
      await doctor.save();
      res.json({ message: "Doctor verified successfully" });
    } else {
      res.status(404).json({ message: "Doctor not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
