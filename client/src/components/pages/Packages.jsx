import React, { useState } from "react";
import "./Packages.css";
import QuickBookingModal from "./QuickBookingModal";

const Packages = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");

  const handleBookNow = (pkgName) => {
    setSelectedPackage(pkgName);
    setIsModalOpen(true);
  };

  const packageList = [
    {
      id: 1,
      name: "গ্রুপ-এ",
      price: "৭,৫০,০০০/=",
      priceText: "সাত লক্ষ পঞ্চাশ হাজার টাকা",
      duration: "৪০ দিন (শিডিউল প্রাপ্তি সাপেক্ষে কম/বেশী হতে পারে)",
      makkahHotel: "থ্রি স্টার মানের হোটেল হারাম শরীফ থেকে ২০০-৩০০ মিটার দূরত্বে।",
      madinahHotel: "টু/থ্রি স্টার মানের হোটেল মসজিদে নববী থেকে ২০০-৩০০ মিটার দূরত্বে।",
      stayDetails: "সর্বোচ্চ ২৩-২৫ দিন উল্লেখিত হোটেলে থাকতে পারবেন। মদিনা থেকে এসে হজের আগে ২ দিন ও হজের পরে ৩ দিন ৩০০০ মিটারের মধ্যে ভাল মানের বাড়ীতে থাকবেন।",
      specialNote: "প্যাকেজ-এ, এর ভিতর খাবার ও কোরবা‌নি অন্তর্ভুক্ত।",
      isPopular: true,
    },
    {
      id: 2,
      name: "গ্রুপ-বি",
      price: "৬,৭৫,০০০/=",
      priceText: "ছয় লক্ষ পঁচাত্তর হাজার টাকা",
      duration: "৪০ দিন",
      makkahHotel: "ওয়ান/টু স্টার মানের হোটেল হারাম শরীফ থেকে ৫০০ মিটার দূরত্বে।",
      madinahHotel: "ওয়ান/টু স্টার মানের হোটেল মসজিদে নববী থেকে ৩০০-৪০০ মিটার দূরত্বে।",
      stayDetails: "সর্বোচ্চ ২৩-২৫ দিন উল্লেখিত হোটেলে থাকতে পারবেন। মদিনা থেকে এসে হজের আগে ২ দিন ও হজের পরে ৩ দিন ৩০০০ মিটারের মধ্যে ভাল মানের বাড়ীতে থাকবেন।",
      specialNote: "প্যাকেজ-বি, এর ভিতর খাবার ও কোরবা‌নি অন্তর্ভুক্ত।",
      isPopular: false,
    },
    {
      id: 3,
      name: "গ্রুপ-সি",
      price: "৬,০০,০০০/=",
      priceText: "ছয় লক্ষ টাকা",
      duration: "৪০ দিন",
      makkahHotel: "ওয়ান/টু স্টার মানের হোটেল হারাম শরীফ থেকে ৭০০ মিটার দূরত্বে।",
      madinahHotel: "ওয়ান স্টার মানের হোটেল মসজিদে নববী থেকে ৮০০ মিটার দূরত্বে।",
      stayDetails: "সর্বোচ্চ ২৩-২৫ দিন উল্লেখিত হোটেলে থাকতে পারবেন। মদিনা থেকে এসে হজের আগে ২ দিন ও হজের পরে ৩ দিন ৩০০০ মিটারের মধ্যে ভাল মানের বাড়ীতে থাকবেন।",
      specialNote: "প্যাকেজ-সি এর ভিতর খাবার ও কোরবা‌নি অন্তর্ভুক্ত।",
      isPopular: false,
    },
    {
      id: 4,
      name: "সাধারণ প্যাকেজ",
      price: "৫,১৫,০০০/=",
      priceText: "পাঁচ লক্ষ পনের হাজার টাকা",
      duration: "৪০ দিন (এয়ারলাইন্স থেকে শিডিউল প্রাপ্তি সাপেক্ষে কম/বেশি হতে পারে)",
      makkahHotel: "পবিত্র মসজিদুল হারামের বহিঃ চত্বর হতে সর্বোচ্চ ২ কি. মি. এর ভিতরে।",
      madinahHotel: "পবিত্র মসজিদে নববী থেকে সর্বোচ্চ ১ কি.মি. এর ভিতরে।",
      stayDetails: "অ্যাটাচড বাথরুমসহ প্রতি রুমে সর্বোচ্চ ৬ জনের আবাসন। কক্ষে/ফ্লোরে ফ্রিজ ও পানির জারের ব্যবস্থা (হ্যান্ডওয়াশ/সাবান নিজ দায়িত্বে)।",
      specialNote: "তিন বেলা খাবার পার্সেল সরবরাহ করা হবে। কুরবানীর টাকা নুসুক প্লাটফর্মে পরিশোধযোগ্য।",
      isPopular: false,
    },
  ];

  return (
    <section className="packages-section">
      <div className="packages-container">
        
        <div className="section-header animate-fade-up">
          <span className="section-badge">পবিত্র হজ প্যাকেজসমূহ</span>
          <h2 className="section-title">আপনাদের সুবিধার্থে আমাদের প্যাকেজসমূহ</h2>
          <p className="section-subtitle">
            দীর্ঘ অভিজ্ঞতার আলোকে হাজী সাহেবদের সুবিধার্থে হজের যাবতীয় আরকান, আহকাম সুন্নাহ ও সঠিক নিয়মে আদায়ের জন্য আমরা বিশেষ প্যাকেজ প্রোগ্রামের আয়োজন করেছি।
          </p>
        </div>

        {/* প্যাকেজ কার্ড গ্রিড */}
        <div className="packages-grid">
          {packageList.map((pkg, index) => (
            <div className={`package-card animate-fade-up delay-${index + 1}`} key={pkg.id}>
              {pkg.isPopular && <div className="popular-badge">সর্বাধিক জনপ্রিয়</div>}
              
              <div className="pkg-header">
                <h3>{pkg.name}</h3>
                <div className="pkg-price">{pkg.price}</div>
                <div className="pkg-price-text">({pkg.priceText})</div>
              </div>

              <div className="pkg-body">
                <div className="pkg-info-item">
                  <i className="fa-regular fa-clock"></i>
                  <div>
                    <strong>প্যাকেজের মেয়াদকাল:</strong> {pkg.duration}
                  </div>
                </div>
                
                <div className="pkg-info-item">
                  <i className="fa-solid fa-kaaba"></i>
                  <div>
                    <strong>আবাসন (মক্কা):</strong> {pkg.makkahHotel}
                  </div>
                </div>

                <div className="pkg-info-item">
                  <i className="fa-solid fa-mosque"></i>
                  <div>
                    <strong>আবাসন (মদিনা):</strong> {pkg.madinahHotel}
                  </div>
                </div>

                <div className="pkg-info-item">
                  <i className="fa-solid fa-bed"></i>
                  <div>
                    <strong>রুম সুবিধা ও অবস্থান:</strong> {pkg.stayDetails}
                  </div>
                </div>
              </div>

              <div className="pkg-footer">
                <div className="special-note">
                  <i className="fa-solid fa-star"></i> {pkg.specialNote}
                </div>
                <button 
                  className="book-pkg-btn"
                  onClick={() => handleBookNow(`${pkg.name} (${pkg.price})`)}
                >
                  প্রি-বুকিং করুন <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* উমরাহ প্যাকেজ ব্যানার (নতুন যুক্ত করা হয়েছে) */}
        <div className="umrah-banner animate-fade-up delay-4">
          <div className="umrah-banner-content">
            <div className="umrah-icon-box">
              <i className="fa-solid fa-kaaba"></i>
            </div>
            <div>
              <h3>উমরাহ প্যাকেজ (আলোচনা সাপেক্ষে)</h3>
              <p>সারা বছরব্যাপী আমরা উমরাহ প্যাকেজ পরিচালনা করে থাকি। আপনার সুবিধা, সময় এবং বাজেট অনুযায়ী উমরাহ প্যাকেজ কাস্টমাইজ করতে আমাদের সাথে যোগাযোগ করুন।</p>
            </div>
          </div>
          <button 
            className="umrah-contact-btn"
            onClick={() => handleBookNow("উমরাহ প্যাকেজ (আলোচনা সাপেক্ষে)")}
          >
            যোগাযোগ করুন <i className="fa-solid fa-headset"></i>
          </button>
        </div>

        {/* সব প্যাকেজের কমন সুবিধা */}
        <div className="common-features-section animate-fade-up delay-4">
          <h3 className="common-features-title">প্যাকেজের সাধারণ সুবিধাসমূহ</h3>
          <div className="features-grid">
            <div className="feature-item">
              <i className="fa-solid fa-campground"></i>
              <h4>মিনা</h4>
              <p>শীতাতপ নিয়ন্ত্রিত তাবুতে মেট্রস, বালিশ এর ব্যবস্থা করা হবে। এজেন্সীর খরচে সৌদি মোয়াল্লিমের ব্যবস্থাপনায় খাবার।</p>
            </div>
            <div className="feature-item">
              <i className="fa-solid fa-plane"></i>
              <h4>পরিবহন</h4>
              <p>বিমান/সৌদি এয়ার লাইন্স/ফ্লাইনাস এর মাধ্যমে যাতায়াত।</p>
            </div>
            <div className="feature-item">
              <i className="fa-solid fa-map-location-dot"></i>
              <h4>জিয়ারত</h4>
              <p>মক্কা ও মদিনায় দর্শনীয় স্থানসমূহ জিয়ারতের সু-ব্যবস্থা।</p>
            </div>
          </div>

          <div className="food-alert-box">
            <i className="fa-solid fa-circle-info"></i>
            <div>
              <strong>খাবার সংক্রান্ত জরুরি তথ্য:</strong> সৌদি সরকারের নিয়ম অনুযায়ী প্যাকেজের সঙ্গে খাবার নির্ধারিত ক্যাটারিং কোম্পানির মাধ্যমে নেয়া বাধ্যতামূলক। পরবর্তীতে নিয়মের শিথিলতায় যদি কোন হজ যাত্রী খাবার না নিতে চান সেক্ষেত্রে ৪০,০০০/- টাকা ফেরত নিতে পারবেন।
            </div>
          </div>
        </div>

      </div>

      {/* প্রি-বুকিং মোডাল */}
      <QuickBookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedPackage={selectedPackage}
      />
    </section>
  );
};

export default Packages;