//routes/donationRoutes.js

import express from "express";
import Donation from "../models/donationModel.js";
import User from "../models/userModel.js";
import JWT from "jsonwebtoken"; // টোকেনের জন্য এটি প্রয়োজন
import { requireSignIn } from "../middleware/authMiddleware.js"; // আপনার মিডলওয়্যার পাথ অনুযায়ী
import { isAdmin } from "../middleware/authMiddleware.js";
import donationModel from "../models/donationModel.js";
import userModel from "../models/userModel.js";

const router = express.Router();

// --- Controller Logic ---

const createDonationController = async (req, res) => {
  try {
    const { name, phone, amount, fund, paymentMethod, transactionId } =
      req.body;

    // ১. ভ্যালিডেশন
    if (!name || !phone || !amount || !fund) {
      return res.status(400).send({
        success: false,
        message: "সবগুলো ঘর পূরণ করুন",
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

// --- Admin Stats Controller ---

// export const getAdminStatsController = async (req, res) => {
//   try {
//     const totalDonations = await donationModel.countDocuments();
//     const allDonations = await donationModel.find().sort({ createdAt: -1 });

//     // এগ্রিগেশন ব্যবহার করে তহবিল ভিত্তিক মোট টাকার হিসাব
//     const fundWise = await donationModel.aggregate([
//       { $group: { _id: "$fund", total: { $sum: "$amount" } } },
//     ]);

//     const totalAmountResult = await donationModel.aggregate([
//       { $group: { _id: null, total: { $sum: "$amount" } } },
//     ]);

//     const totalUsers = await userModel.countDocuments();

//     res.status(200).send({
//       success: true,
//       stats: {
//         totalDonations,
//         totalAmount: totalAmountResult[0]?.total || 0,
//         totalUsers,
//         fundWise,
//       },
//       allDonations, // এটি এক্সেল এক্সপোর্টের জন্য কাজে লাগবে
//     });
//   } catch (error) {
//     res.status(500).send({ success: false, error });
//   }
// };

export const getAdminStatsController = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 20;
    const skip = (page - 1) * limit;
    
    // ফ্রন্টএন্ড থেকে আসা নতুন প্যারামিটারগুলো ধরুন
    const { search = "", date = "", fund = "All" } = req.query;

    // মূল কুয়েরি অবজেক্ট
    let searchQuery = {};

    // ১. নাম বা ফোন নম্বর সার্চ লজিক
    if (search) {
      searchQuery.$or = [
        { phone: { $regex: search, $options: "i" } },
        { name: { $regex: search, $options: "i" } },
      ];
    }

    // ২. খাতের (Fund) ফিল্টার লজিক
    if (fund && fund !== "All") {
      // এনকোড করা বাংলা টেক্সট থাকলে তা ডিকোড করে নেওয়া ভালো
      searchQuery.fund = decodeURIComponent(fund);
    }

    // ৩. তারিখের ফিল্টার লজিক (Date Range Fix)
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0); // ওই দিনের শুরু
      const end = new Date(date);
      end.setHours(23, 59, 59, 999); // ওই দিনের শেষ
      
      searchQuery.createdAt = { $gte: start, $lte: end };
    }

    // সার্চ অনুযায়ী ফিল্টার করা ডাটা গণনা ও ফেচ করা
    const totalFilteredDonations = await donationModel.countDocuments(searchQuery);
    const allDonations = await donationModel.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // স্ট্যাটাস কার্ডের এগ্রিগেশন (এটি সবসময় মোট ডাটার ওপর হবে)
    const fundWise = await donationModel.aggregate([
      { $group: { _id: "$fund", total: { $sum: "$amount" } } },
    ]);

    const totalAmountResult = await donationModel.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalUsers = await userModel.countDocuments();
    const totalDonations = await donationModel.countDocuments();

    res.status(200).send({
      success: true,
      stats: {
        totalDonations,
        totalAmount: totalAmountResult[0]?.total || 0,
        totalUsers,
        fundWise,
      },
      allDonations,
      totalPages: Math.ceil(totalFilteredDonations / limit),
      currentPage: page,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ success: false, message: "সার্ভারে সমস্যা হয়েছে", error });
  }
};

// কন্ট্রোলার
export const updateDonationStatusController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const donation = await Donation.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
    res
      .status(200)
      .send({ success: true, message: "Status Updated", donation });
  } catch (error) {
    res.status(500).send({ success: false, error });
  }
};

// --- Routes ---
router.post("/create-donation", createDonationController);
router.get("/get-history/:phone", getDonationByPhoneController);

// Admin route to get stats
router.get("/admin/stats", requireSignIn, isAdmin, getAdminStatsController);
// রাউট
router.put(
  "/update-status/:id",
  requireSignIn,
  isAdmin,
  updateDonationStatusController,
);

export default router;
