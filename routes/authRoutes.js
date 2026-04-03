//routes/authRoutes.js

import express from "express";
import userModel from "../models/userModel.js";
import JWT from "jsonwebtoken";
import { requireSignIn } from "../middleware/authMiddleware.js"; // আপনার মিডলওয়্যার পাথ অনুযায়ী

const router = express.Router();

// ==========================================
//          CONTROLLER LOGIC
// ==========================================
// ১. ওটিপি পাঠানো (শুধুমাত্র নিবন্ধিত ইউজারদের জন্য)
export const sendOTPController = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).send({ message: "ফোন নম্বর প্রয়োজন" });

    // ১. চেক করা: এই নম্বর দিয়ে আগে কেউ ডোনেট করেছে কি না (ইউজার আছে কি না)
    let user = await userModel.findOne({ phone });

    if (!user) {
      // যদি ইউজার না থাকে, তবে ওটিপি না পাঠিয়ে এরর পাঠানো
      return res.status(404).send({
        success: false,
        message: "আপনার এই নম্বরটি নিবন্ধিত নয়।",
        notRegistered: true, // ফ্রন্টএন্ডে বিশেষ ওয়ার্নিং দেখানোর জন্য
      });
    }

    // ২. ওটিপি জেনারেট করা (যেহেতু ইউজার পাওয়া গেছে)
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // ১০ মিনিট মেয়াদ

    // ওটিপি আপডেট করা (এখানে আর upsert লাগবে না)
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // টেস্টিং পারপাস: কনসোলে ওটিপি প্রিন্ট
    console.log(`---------------------------`);
    console.log(`SABEEL LOGIN OTP FOR ${phone}: ${otp}`);
    console.log(`---------------------------`);

    res.status(200).send({
      success: true,
      message: "আপনার ফোনে ৪ ডিজিটের ওটিপি পাঠানো হয়েছে",
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "ওটিপি পাঠাতে সমস্যা হয়েছে" });
  }
};

// ২. ওটিপি ভেরিফাই করে লগইন (আগের মতোই থাকবে)
export const verifyOTPController = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const user = await userModel.findOne({ phone, otp });

    if (!user || user.otpExpires < Date.now()) {
      return res
        .status(400)
        .send({ success: false, message: "ওটিপি ভুল বা মেয়াদ শেষ" });
    }

    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    const token = await JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).send({
      success: true,
      message: "লগইন সফল হয়েছে",
      user: {
        _id: user._id,
        name: user.name,
        phone: user.phone,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "ভেরিফিকেশনে সমস্যা হয়েছে" });
  }
};

// ==========================================
//                ROUTES
// ==========================================

// ওটিপি পাঠানোর রাউট
router.post("/send-otp", sendOTPController);

// ওটিপি ভেরিফাই করার রাউট
router.post("/verify-otp", verifyOTPController);

// ইউজার অথেন্টিকেশন চেক (AuthRoute এর জন্য)
router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});

// এডমিন অথেন্টিকেশন চেক (ভবিষ্যতের জন্য)
router.get("/admin-auth", requireSignIn, (req, res) => {
  // এখানে এডমিন মিডলওয়্যারও যোগ করতে পারেন
  res.status(200).send({ ok: true });
});

export default router;
