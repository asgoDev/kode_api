import mongoose from "mongoose";

const barberSchema = new mongoose.Schema(
  {
    ci: {
      type: String,
      unique: true,
      required: true,
      minlength: 6,
      maxlength: 10,
      match: /^[0-9]+$/,
      trim: true,
    },
    firstName: { type: String, required: true, minlength: 3, maxlength: 50 },
    lastName: { type: String, required: true, minlength: 3, maxlength: 50 },
    birthDate: { type: Date, required: true },
    phone: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 15,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      trim: true,
    },
    address: { type: String },
    gender: {
      type: String,
      enum: ["m", "f", "o"],
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Barber", barberSchema);
