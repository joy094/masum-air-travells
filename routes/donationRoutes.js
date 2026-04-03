//routes/donationRoutes.js

import express from "express";
import Donation from "../models/donationModel.js";
import User from "../models/userModel.js";
import JWT from "jsonwebtoken"; // টোকেনের জন্য এটি প্রয়োজন

const router = express.Router();

// --- Controller Logic ---

const createDonationController = async (req, res) => {
  try {
    const { name, phone, amount, fund, paymentMethod, transactionId } = req.body;

    // ১. ভ্যালিডেশন
    if (!name || !phone || !amount || !fund) {
      return res.status(400).send({ 
        success: false, 
        message: "সবগুলো ঘর পূরণ করুন" 
      });
    }

    // ২. ইউজার চেক করা (ফোন নম্বর দিয়ে)
    let user = await User.findOne({ phone });

    // ৩. যদি ইউজার না থাকে, তবে নতুন ইউজার তৈরি করা (Auto-Signup)
    if (!user) {
      user = await new User({
        name,
        phone,
        // যেহেতু ওটিপি সিস্টেম হবে, পাসওয়ার্ড ফিল্ডে একটি র‍্যান্ডম ভ্যালু দিচ্ছি
        password: Math.random().toString(36).slice(-8), 
        address: "Not provided",
      }).save();
    }

    // ৪. ডোনেশন ডাটা তৈরি
    const newDonation = await new Donation({
      user: user._id, // আপনার মডেল অনুযায়ী এটি 'user' হবে (userId নয়)
      name,
      phone,
      amount,
      fund,
      paymentMethod: paymentMethod || "Manual",
      transactionId,
      status: "Pending",
      isGuest: true,
    }).save();

    // ৫. অটো-লগইন এর জন্য JWT টোকেন তৈরি
    const token = await JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).send({
      success: true,
      message: "ডোনেশন সফল হয়েছে এবং আপনার প্রোফাইল তৈরি হয়েছে।",
      user: {
        _id: user._id,
        name: user.name,
        phone: user.phone,
        role: user.role,
      },
      token, // এই টোকেনটি ফ্রন্টএন্ডে পাঠিয়ে দিলাম
      donation: newDonation,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "ডোনেশন সেভ করতে সমস্যা হয়েছে",
      error: error.message,
    });
  }
};

// ইউজারের ফোন নম্বর দিয়ে ডোনেশন হিস্ট্রি দেখা
const getDonationByPhoneController = async (req, res) => {
  try {
    const { phone } = req.params;
    const donations = await Donation.find({ phone }).sort({ createdAt: -1 });

    if (!donations || donations.length === 0) {
      return res.status(404).send({
        success: false,
        message: "এই নম্বরে কোনো ডোনেশন পাওয়া যায়নি",
      });
    }

    res.status(200).send({
      success: true,
      count: donations.length,
      donations,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "তথ্য আনতে সমস্যা হয়েছে",
      error,
    });
  }
};

// --- Routes ---
router.post("/create-donation", createDonationController);
router.get("/get-history/:phone", getDonationByPhoneController);

export default router;