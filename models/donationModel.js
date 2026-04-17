import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.ObjectId,
      ref: "users",
    },
    name: {
      type: String,
      required: [true, "নাম প্রদান করা আবশ্যক"],
      trim: true,
    },
    // ফোন নম্বর এখন আর বাধ্যতামূলক নয়, কারণ ইউজার ইমেইল দিতে পারে
    phone: {
      type: String,
      // required: true সরিয়ে দেওয়া হলো
    },
    // নতুন ইমেইল ফিল্ড যোগ করা হলো (ঐচ্ছিক)
    email: {
      type: String,
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, "টাকার পরিমাণ আবশ্যক"],
    },
    fund: {
      type: String,
      required: [true, "তহবিল বা খাতের নাম আবশ্যক"],
      enum: [
        // "জাকাত",
        // "সাদাকাহ",
        // "এতিমখানা",
        // "মসজিদ ফান্ড",
        // "ত্রাণ",
        // "অন্যান্য",


        "সাধারন তহবিল",
        "সাদাকাহ",
        "জাকাত",
        "লাইব্রেরি ",
        " দাওয়া ও রিসার্চ ",
        "জমি ক্রয়",
        "শিক্ষা প্রতিষ্ঠান ",
        " বৃক্ষরোপন",
        "জরুরী দুর্যোগ তহবিল",
        
      ],
    },
    paymentMethod: {
      type: String,
      default: "Manual",
    },
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Success", "Failed", "Cancelled"], // "Cancelled" যোগ করা হলো অ্যাডমিন প্যানেলের সাথে মিল রাখতে
    },
    transactionId: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Donation", donationSchema);
