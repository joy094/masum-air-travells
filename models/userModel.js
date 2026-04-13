// ================== USER MODEL ==================

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      sparse: true,
      unique: true,
      index: true,
    },
    email: {
      type: String,
      trim: true,
      sparse: true,
      trim: true,
      
    },
    password: {
      type: String,
      // গেস্ট বা ওটিপি ইউজারের জন্য এটি আর বাধ্যতামূলক (required) নয়
    },
    otp: {
      type: String, // ওটিপি কোডটি এখানে সেভ হবে
    },
    otpExpires: {
      type: Date, // ওটিপি কতক্ষণ পর্যন্ত কাজ করবে (Expiry Time)
    },
    address: {
      type: String,
    },
    role: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export default mongoose.model("users", userSchema);
