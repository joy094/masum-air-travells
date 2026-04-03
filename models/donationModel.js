
// ================== DONATION MODEL ==================


import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.ObjectId,
      ref: "users", // যদি লগইন করা ইউজার হয়, তার আইডি থাকবে
    },
    name: {
      type: String,
      required: [true, "নাম প্রদান করা আবশ্যক"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "ফোন নাম্বার আবশ্যক"],
    },
    amount: {
      type: Number,
      required: [true, "টাকার পরিমাণ আবশ্যক"],
    },
    fund: {
      type: String,
      required: [true, "তহবিল বা খাতের নাম আবশ্যক"],
      enum: [
        "জাকাত",
        "সাদাকাহ",
        "এতিমখানা",
        "মসজিদ ফান্ড",
        "ত্রাণ",
        "অন্যান্য",
      ], // আপনার ড্রপডাউন অপশন অনুযায়ী
    },
    paymentMethod: {
      type: String,
      default: "Manual/Testing", // পরবর্তীতে bKash, Nagad ইত্যাদি হবে
    },
    status: {
      type: String,
      default: "Pending", // পেমেন্ট ভেরিফাই হওয়ার আগ পর্যন্ত পেন্ডিং থাকবে
      enum: ["Pending", "Success", "Failed"],
    },
    transactionId: {
      type: String, // পেমেন্ট গেটওয়ের জন্য প্রয়োজনীয়
      unique: true,
      sparse: true, // এটি নাল ভ্যালু এলাউ করবে কিন্তু ইউনিক হতে হবে
    },
  },
  { timestamps: true }, // এতে ডোনেশন দেওয়ার সময় এবং তারিখ অটোমেটিক সেভ হবে
);

export default mongoose.model("Donation", donationSchema);
