const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Doctor = require('./models/Doctor');

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Doctor.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });

    // Create Patient
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: hashedPassword,
      role: 'patient'
    });

    // Create Doctors
    const doc1User = await User.create({
      name: 'Dr. Smith',
      email: 'smith@example.com',
      password: hashedPassword,
      role: 'doctor'
    });

    const doc2User = await User.create({
      name: 'Dr. Jane',
      email: 'jane@example.com',
      password: hashedPassword,
      role: 'doctor'
    });

    await Doctor.create({
      userId: doc1User._id,
      specialization: 'Cardiology',
      experience: 10,
      bio: 'Expert in heart health.',
      isVerified: true,
      availability: [{ day: 'Monday', slots: ['10:00 AM', '02:00 PM'] }]
    });

    await Doctor.create({
      userId: doc2User._id,
      specialization: 'Pediatrics',
      experience: 5,
      bio: 'Caring for children.',
      isVerified: false,
      availability: [{ day: 'Wednesday', slots: ['09:00 AM', '01:00 PM'] }]
    });

    console.log('Database seeded!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
