import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ১. useNavigate ইমপোর্ট করা হলো
import "./Hero.css";
import QuickBookingModal from "./QuickBookingModal";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate(); // ২. হুক ইনিশিয়ালাইজ করা হলো

  // ৩. "প্যাকেজ দেখুন" বাটনে ক্লিক করলে সরাসরি /packages রাউটে নিয়ে যাবে
  const handleViewPackages = () => {
    navigate("/packages");
  };

  return (
    <section className="hero-section">
      {/* ডার্ক ওভারলে */}
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-badge animate-slide-down">
          স্বাগতম মাছুম এয়ার ট্রাভেলস্-এ
        </div>

        <h1 className="hero-title animate-fade-up">
          পবিত্র হজ্জ ও উমরাহ প্যাকেজ-২০২৭
        </h1>

        <p className="hero-subtitle animate-fade-up delay-1">
          ২৪ বছরের বিশ্বস্ততা, অভিজ্ঞতা ও সুনামের সাথে আল্লাহর মেহমানদের সেবায় আমরা সর্বদা নিয়োজিত। আপনার পবিত্র সফর হোক নিরাপদ ও চিন্তামুক্ত।
        </p>

        <div className="hero-btn-group animate-fade-up delay-2">
          {/* প্রি-বুকিং বাটন - মোডাল ওপেন করবে */}
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            প্রি-বুকিং করুন
            <span className="btn-icon">➔</span>
          </button>

          {/* প্যাকেজ দেখুন বাটন - আলাদা রাউটে নিয়ে যাবে */}
          <button className="btn-secondary" onClick={handleViewPackages}>
            প্যাকেজ দেখুন
          </button>
        </div>

        <div className="trust-indicators animate-fade-up delay-3">
          <span>✈️ Biman Approved</span>
          <span>✅ ATAB & HAAB Member</span>
          <span>📜 License No: 1012</span>
        </div>
      </div>

      {/* প্রি-বুকিং মোডাল কম্পোনেন্ট */}
      <QuickBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Hero;