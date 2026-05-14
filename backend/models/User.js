const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^\d{10}$/, 'Phone must be 10 digits'],
    },
    role: {
      type: String,
      enum: ['driver', 'passenger'],
      required: [true, 'Role is required'],
    },
    vehicleDetails: {
      // Only for drivers
      model: { type: String },
      plateNumber: { type: String },
      seats: { type: Number, min: 1, max: 8 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
