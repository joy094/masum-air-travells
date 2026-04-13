//routes/authRoutes.js

import express from "express";
import userModel from "../models/userModel.js";
import JWT from "jsonwebtoken";
import { requireSignIn } from "../middleware/authMiddleware.js"; // আপনার মিডলওয়্যার পাথ অনুযায়ী
import { sendEmail } from "../helpers/emailHelper.js";

const router = express.Router();

// ==========================================
//          CONTROLLER LOGIC
// ==========================================
// ১. ওটিপি পাঠানো (শুধুমাত্র নিবন্ধিত ইউজারদের জন্য)

export const sendOTPController = async (req, res) => {
  try {
    const { identifier } = req.body; // identifier = ফোন নম্বর অথবা ইমেইল
    if (!identifier)
      return res.status(400).send({ message: "ফোন বা ইমেইল প্রয়োজন" });

    // ১. চেক করা: ফোন অথবা ইমেইল দিয়ে ইউজার নিবন্ধিত কি না
    let user = await userModel.findOne({
      $or: [{ phone: identifier }, { email: identifier }],
    });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "আপনার এই তথ্যটি নিবন্ধিত নয়।",
        notRegistered: true,
      });
    }

    // ২. ৪ ডিজিটের ওটিপি জেনারেট করা
    // const otp = Math.floor(1000 + Math.random() * 9000).toString();
    // const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // ১০ মিনিট মেয়াদ

    // user.otp = otp;
    // user.otpExpires = otpExpires;
    // await user.save();

    // // ৩. ওটিপি পাঠানো (লজিক)
    // console.log(`---------------------------`);
    // console.log(`SABEEL LOGIN OTP FOR ${identifier}: ${otp}`);
    // console.log(`---------------------------`);

    // এখানে আপনি Nodemailer ব্যবহার করে ইমেইলে ওটিপি পাঠাতে পারেন (যদি ইউজার ইমেইল দিয়ে লগইন করে)
    // if(identifier.includes('@')) { await sendEmailOTP(identifier, otp); }

    //     res.status(200).send({
    //       success: true,
    //       message: identifier.includes("@")
    //         ? "আপনার ইমেইলে ওটিপি পাঠানো হয়েছে"
    //         : "আপনার ফোনে ওটিপি পাঠানো হয়েছে",
    //     });
    //   } catch (error) {
    //     console.log(error);
    //     res
    //       .status(500)
    //       .send({ success: false, message: "ওটিপি পাঠাতে সমস্যা হয়েছে" });
    //   }
    // };
    // ২. ওটিপি জেনারেট করা
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // ১০ মিনিট মেয়াদ

    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // ৩. ওটিপি পাঠানোর লজিক (ইমেইল অথবা কনসোল)
    if (identifier.includes("@")) {
      // যদি ইউজার ইমেইল দিয়ে লগইন করতে চায়
      const emailBody = `
        <div style="font-family: sans-serif; border: 1px solid #eee; padding: 20px; border-radius: 10px; max-width: 500px;">
          <h2 style="color: #333; text-align: center;">লগইন ওটিপি কোড</h2>
          <p>আস-সালামু আলাইকুম,</p>
          <p><b>সাবিল ফাউন্ডেশন</b> অ্যাকাউন্টে লগইন করার জন্য আপনার ৪ ডিজিটের ওটিপি কোডটি নিচে দেওয়া হলো:</p>
          <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #2e7d32; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 13px;">এই কোডটি আগামী ১০ মিনিটের জন্য কার্যকর থাকবে। দয়া করে এটি কারো সাথে শেয়ার করবেন না।</p>
          <hr style="border: none; border-top: 1px solid #eee;"/>
          <p style="font-size: 12px; color: #999;">এটি একটি অটো-জেনারেটেড ইমেইল। এখানে রিপ্লাই করার প্রয়োজন নেই।</p>
        </div>
      `;

       sendEmail(identifier, "লগইন ওটিপি - সাবিল ফাউন্ডেশন", emailBody);
    } else {
      // যদি ফোন নম্বর হয় (এখানে আপনি আপনার SMS API ব্যবহার করতে পারেন)
      console.log(`---------------------------`);
      console.log(`SABEEL LOGIN OTP FOR ${identifier}: ${otp}`);
      console.log(`---------------------------`);
    }

    res.status(200).send({
      success: true,
      message: identifier.includes("@")
        ? "আপনার ইমেইলে ৪ ডিজিটের ওটিপি পাঠানো হয়েছে"
        : "আপনার ফোনে ৪ ডিজিটের ওটিপি পাঠানো হয়েছে",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "ওটিপি পাঠাতে সমস্যা হয়েছে",
    });
  }
};

// ২. ওটিপি ভেরিফাই করে লগইন (আগের মতোই থাকবে)

export const verifyOTPController = async (req, res) => {
  try {
    const { identifier, otp } = req.body; // identifier = ফোন বা ইমেইল

    const user = await userModel.findOne({
      $or: [{ phone: identifier }, { email: identifier }],
      otp,
    });

    if (!user || user.otpExpires < Date.now()) {
      return res.status(400).send({
        success: false,
        message: "ওটিপি ভুল বা মেয়াদ শেষ",
      });
    }

    // ওটিপি ব্যবহার হয়ে গেলে মুছে ফেলা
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
        email: user.email, // ইমেইল রেসপন্সে যোগ করা হলো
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
