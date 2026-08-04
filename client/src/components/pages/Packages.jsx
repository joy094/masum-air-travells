import React, { useState } from "react";
import "./Packages.css";
import QuickBookingModal from "./QuickBookingModal";

const Packages = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");

  // বুকিং বাটনে ক্লিক করলে মোডাল ওপেন হবে
  const handleBookNow = (pkgName) => {
    setSelectedPackage(pkgName);
    setIsModalOpen(true);
  };

  // ================= হজ্জ প্যাকেজের ডাটা =================
  const hajjPackages = [
    {
      id: 1,
      name: "গ্রুপ-এ",
      price: "৭,৫০,০০০/=",
      priceText: "সাত লক্ষ পঞ্চাশ হাজার টাকা",
      duration: "৪০ দিন (শিডিউল প্রাপ্তি সাপেক্ষে কম/বেশী হতে পারে)",
      makkahHotel:
        "থ্রি স্টার মানের হোটেল হারাম শরীফ থেকে ২০০-৩০০ মিটার দূরত্বে।",
      madinahHotel:
        "টু/থ্রি স্টার মানের হোটেল মসজিদে নববী থেকে ২০০-৩০০ মিটার দূরত্বে।",
      stayDetails:
        "সর্বোচ্চ ২৩-২৫ দিন উল্লেখিত হোটেলে থাকতে পারবেন। মদিনা থেকে এসে হজের আগে ২ দিন ও হজের পরে ৩ দিন ৩০০০ মিটারের মধ্যে ভাল মানের বাড়ীতে থাকবেন।",
      specialNote: "প্যাকেজ-এ, এর ভিতর খাবার ও কোরবা‌নি অন্তর্ভুক্ত।",
      isPopular: true,
    },
    {
      id: 2,
      name: "গ্রুপ-বি",
      price: "৬,৭৫,০০০/=",
      priceText: "ছয় লক্ষ পঁচাত্তর হাজার টাকা",
      duration: "৪০ দিন",
      makkahHotel:
        "ওয়ান/টু স্টার মানের হোটেল হারাম শরীফ থেকে ৫০০ মিটার দূরত্বে।",
      madinahHotel:
        "ওয়ান/টু স্টার মানের হোটেল মসজিদে নববী থেকে ৩০০-৪০০ মিটার দূরত্বে।",
      stayDetails:
        "সর্বোচ্চ ২৩-২৫ দিন উল্লেখিত হোটেলে থাকতে পারবেন। মদিনা থেকে এসে হজের আগে ২ দিন ও হজের পরে ৩ দিন ৩০০০ মিটারের মধ্যে ভাল মানের বাড়ীতে থাকবেন।",
      specialNote: "প্যাকেজ-বি, এর ভিতর খাবার ও কোরবা‌নি অন্তর্ভুক্ত।",
      isPopular: false,
    },
    {
      id: 3,
      name: "গ্রুপ-সি",
      price: "৬,০০,০০০/=",
      priceText: "ছয় লক্ষ টাকা",
      duration: "৪০ দিন",
      makkahHotel:
        "ওয়ান/টু স্টার মানের হোটেল হারাম শরীফ থেকে ৭০০ মিটার দূরত্বে।",
      madinahHotel:
        "ওয়ান স্টার মানের হোটেল মসজিদে নববী থেকে ৮০০ মিটার দূরত্বে।",
      stayDetails:
        "সর্বোচ্চ ২৩-২৫ দিন উল্লেখিত হোটেলে থাকতে পারবেন। মদিনা থেকে এসে হজের আগে ২ দিন ও হজের পরে ৩ দিন ৩০০০ মিটারের মধ্যে ভাল মানের বাড়ীতে থাকবেন।",
      specialNote: "প্যাকেজ-সি এর ভিতর খাবার ও কোরবা‌নি অন্তর্ভুক্ত।",
      isPopular: false,
    },
    {
      id: 4,
      name: "সাধারণ প্যাকেজ",
      price: "৫,১৫,০০০/=",
      priceText: "পাঁচ লক্ষ পনের হাজার টাকা",
      duration:
        "৪০ দিন (এয়ারলাইন্স থেকে শিডিউল প্রাপ্তি সাপেক্ষে কম/বেশি হতে পারে)",
      makkahHotel:
        "পবিত্র মসজিদুল হারামের বহিঃ চত্বর হতে সর্বোচ্চ ২ কি. মি. এর ভিতরে।",
      madinahHotel: "পবিত্র মসজিদে নববী থেকে সর্বোচ্চ ১ কি.মি. এর ভিতরে।",
      stayDetails:
        "অ্যাটাচড বাথরুমসহ প্রতি রুমে সর্বোচ্চ ৬ জনের আবাসন। কক্ষে/ফ্লোরে ফ্রিজ ও পানির জারের ব্যবস্থা।",
      specialNote:
        "তিন বেলা খাবার পার্সেল সরবরাহ করা হবে। কুরবানীর টাকা নুসুক প্লাটফর্মে পরিশোধযোগ্য।",
      isPopular: false,
    },
  ];

  // ================= উমরাহ প্যাকেজের ডাটা =================
  const umrahPackages = [
    {
      id: 1,
      name: "স্ট্যান্ডার্ড",
      subtitle: "উমরাহ প্যাকেজ",
      price: "১,৫০,০০০/=",
      features: [
        {
          icon: "fa-solid fa-plane-departure",
          text: "যাওয়া-আসার এয়ার টিকিট",
        },
        { icon: "fa-solid fa-bus", text: "সৌদি আরবের সম্পূর্ণ ট্রান্সপোর্ট" },
        { icon: "fa-solid fa-utensils", text: "প্রতিদিন ৩ বেলা খাবার" },
        {
          icon: "fa-solid fa-kaaba",
          text: "মক্কা হোটেল: হারাম থেকে ৭০০-৭৫০ মিটার",
        },
        {
          icon: "fa-solid fa-mosque",
          text: "মদিনা হোটেল: মসজিদে নববী থেকে ৭০০-৮০০ মিটার",
        },
        {
          icon: "fa-solid fa-map-location-dot",
          text: "মক্কা ও মদিনার দর্শনীয় স্থানসমূহে (জিয়ারা) ভ্রমণ",
        },
        { icon: "fa-solid fa-user-tie", text: "অভিজ্ঞ ও সার্বক্ষণিক গাইড" },
        { icon: "fa-solid fa-users", text: "প্রতি রুমে ৪ জনের ব্যবস্থা" },
      ],
      isPopular: false,
    },
    {
      id: 2,
      name: "প্রিমিয়াম",
      subtitle: "উমরাহ প্যাকেজ",
      price: "১,৭০,০০০/=",
      features: [
        {
          icon: "fa-solid fa-plane-departure",
          text: "যাওয়া-আসার এয়ার টিকিট",
        },
        { icon: "fa-solid fa-bus", text: "সৌদি আরবের সম্পূর্ণ ট্রান্সপোর্ট" },
        { icon: "fa-solid fa-utensils", text: "প্রতিদিন ৩ বেলা খাবার" },
        {
          icon: "fa-solid fa-kaaba",
          text: "মক্কা হোটেল: হারাম থেকে ৩০০-৪০০ মিটার",
        },
        {
          icon: "fa-solid fa-mosque",
          text: "মদিনা হোটেল: মসজিদে নববী থেকে ২৫০-৩০০ মিটার",
        },
        {
          icon: "fa-solid fa-map-location-dot",
          text: "মক্কা ও মদিনার দর্শনীয় স্থানসমূহে (জিয়ারা) ভ্রমণ",
        },
        { icon: "fa-solid fa-user-tie", text: "অভিজ্ঞ ও সার্বক্ষণিক গাইড" },
        { icon: "fa-solid fa-users", text: "প্রতি রুমে ৪ জনের ব্যবস্থা" },
      ],
      isPopular: true,
    },
    {
      id: 3,
      name: "স্পেশাল",
      subtitle: "উমরাহ প্যাকেজ",
      price: "১,৯০,০০০/=",
      features: [
        {
          icon: "fa-solid fa-plane-departure",
          text: "যাওয়া-আসার এয়ার টিকিট",
        },
        { icon: "fa-solid fa-bus", text: "সৌদি আরবের সম্পূর্ণ ট্রান্সপোর্ট" },
        { icon: "fa-solid fa-utensils", text: "প্রতিদিন ৩ বেলা খাবার" },
        {
          icon: "fa-solid fa-kaaba",
          text: "মক্কা হোটেল: হারাম থেকে প্রায় ৩০০ মিটার",
        },
        {
          icon: "fa-solid fa-mosque",
          text: "মদিনা হোটেল: মসজিদে নববী থেকে প্রায় ৩০০ মিটার",
        },
        {
          icon: "fa-solid fa-map-location-dot",
          text: "স্পেশাল জিয়ারার ব্যবস্থা",
        },
        { icon: "fa-solid fa-user-tie", text: "অভিজ্ঞ ও সার্বক্ষণিক গাইড" },
        { icon: "fa-solid fa-users", text: "প্রতি রুমে ৪ জনের ব্যবস্থা" },
      ],
      isPopular: false,
    },
    {
      id: 4,
      name: "ভিআইপি",
      subtitle: "উমরাহ প্যাকেজ",
      price: "২,৩০,০০০/=",
      features: [
        {
          icon: "fa-solid fa-plane-departure",
          text: "যাওয়া-আসার এয়ার টিকিট",
        },
        { icon: "fa-solid fa-bus", text: "সৌদি আরবের সম্পূর্ণ ট্রান্সপোর্ট" },
        { icon: "fa-solid fa-utensils", text: "প্রতিদিন ৩ বেলা খাবার" },
        {
          icon: "fa-solid fa-hotel",
          text: "মক্কা ও মদিনায় ৫-তারকা (Five Star) হোটেল",
        },
        {
          icon: "fa-solid fa-location-crosshairs",
          text: "হারাম ও মসজিদে নববীর একদম নিকটবর্তী",
        },
        {
          icon: "fa-solid fa-map-location-dot",
          text: "স্পেশাল জিয়ারার ব্যবস্থা",
        },
        { icon: "fa-solid fa-user-tie", text: "অভিজ্ঞ ও সার্বক্ষণিক গাইড" },
        { icon: "fa-solid fa-users", text: "প্রতি রুমে ৪ জনের ব্যবস্থা" },
      ],
      isPopular: false,
    },
  ];

  return (
    <section className="packages-section">
      <div className="packages-container">
        {/* ================= হজ্জ সেকশন ================= */}
        <div className="section-header animate-fade-up">
          <span className="section-badge">পবিত্র হজ প্যাকেজসমূহ</span>
          <h2 className="section-title">
            আপনাদের সুবিধার্থে আমাদের হজ প্যাকেজসমূহ
          </h2>
          <p className="section-subtitle">
            দীর্ঘ অভিজ্ঞতার আলোকে হাজী সাহেবদের সুবিধার্থে হজের যাবতীয় আরকান,
            আহকাম সুন্নাহ ও সঠিক নিয়মে আদায়ের জন্য আমরা বিশেষ প্যাকেজ
            প্রোগ্রামের আয়োজন করেছি।
          </p>
        </div>

        {/* হজ্জ প্যাকেজ গ্রিড */}
        <div className="packages-grid">
          {hajjPackages.map((pkg, index) => (
            <div
              className={`package-card animate-fade-up delay-${index + 1}`}
              key={pkg.id}
            >
              {pkg.isPopular && (
                <div className="popular-badge">সর্বাধিক জনপ্রিয়</div>
              )}

              <div className="pkg-header">
                <h3>{pkg.name}</h3>
                <div className="pkg-price">{pkg.price}</div>
                <div
                  className="pkg-price-text"
                  style={{ fontSize: "0.9rem", opacity: "0.9" }}
                >
                  ({pkg.priceText})
                </div>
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
                <div
                  className="special-note"
                  style={{
                    fontSize: "0.9rem",
                    marginBottom: "15px",
                    color: "#0f172a",
                    fontWeight: "600",
                  }}
                >
                  <i
                    className="fa-solid fa-star"
                    style={{ color: "#eab308" }}
                  ></i>{" "}
                  {pkg.specialNote}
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

        {/* হজ্জ প্যাকেজের সাধারণ সুবিধা */}
        <div
          className="common-features-section animate-fade-up delay-4"
          style={{ marginBottom: "100px" }}
        >
          <h3
            className="common-features-title"
            style={{
              textAlign: "center",
              fontSize: "1.5rem",
              marginBottom: "30px",
            }}
          >
            হজ প্যাকেজের সাধারণ সুবিধাসমূহ
          </h3>
          <div
            className="features-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
              marginBottom: "30px",
            }}
          >
            <div
              className="feature-item"
              style={{
                textAlign: "center",
                padding: "20px",
                background: "#f8fafc",
                borderRadius: "15px",
                border: "1px solid #f1f5f9",
              }}
            >
              <i
                className="fa-solid fa-campground"
                style={{
                  fontSize: "2rem",
                  color: "#10b981",
                  marginBottom: "15px",
                }}
              ></i>
              <h4>মিনা</h4>
              <p>
                শীতাতপ নিয়ন্ত্রিত তাবুতে মেট্রস, বালিশ এর ব্যবস্থা করা হবে।
                এজেন্সীর খরচে সৌদি মোয়াল্লিমের ব্যবস্থাপনায় খাবার।
              </p>
            </div>
            <div
              className="feature-item"
              style={{
                textAlign: "center",
                padding: "20px",
                background: "#f8fafc",
                borderRadius: "15px",
                border: "1px solid #f1f5f9",
              }}
            >
              <i
                className="fa-solid fa-plane"
                style={{
                  fontSize: "2rem",
                  color: "#10b981",
                  marginBottom: "15px",
                }}
              ></i>
              <h4>পরিবহন</h4>
              <p>বিমান/সৌদি এয়ার লাইন্স/ফ্লাইনাস এর মাধ্যমে যাতায়াত।</p>
            </div>
            <div
              className="feature-item"
              style={{
                textAlign: "center",
                padding: "20px",
                background: "#f8fafc",
                borderRadius: "15px",
                border: "1px solid #f1f5f9",
              }}
            >
              <i
                className="fa-solid fa-map-location-dot"
                style={{
                  fontSize: "2rem",
                  color: "#10b981",
                  marginBottom: "15px",
                }}
              ></i>
              <h4>জিয়ারত</h4>
              <p>মক্কা ও মদিনায় দর্শনীয় স্থানসমূহ জিয়ারতের সু-ব্যবস্থা।</p>
            </div>
          </div>
        </div>

        {/* ================= উমরাহ সেকশন ================= */}
        <div className="section-header animate-fade-up">
          <span className="section-badge">পবিত্র ভ্রমণ, শান্তির পথ</span>
          <h2 className="section-title">পবিত্র উমরাহ প্যাকেজসমূহ</h2>
          <p className="section-subtitle">
            মাসুম এয়ার ট্রাভেলস-এর সাথে আপনার পবিত্র উমরাহ সফর হোক নিরাপদ,
            স্বাচ্ছন্দ্যময় এবং আত্মিক শান্তিতে ভরপুর।
          </p>
        </div>

        {/* উমরাহ প্যাকেজ গ্রিড */}
        <div className="packages-grid">
          {umrahPackages.map((pkg, index) => (
            <div
              className={`package-card animate-fade-up delay-${index + 1}`}
              key={pkg.id}
            >
              {pkg.isPopular && (
                <div className="popular-badge">সর্বাধিক জনপ্রিয়</div>
              )}

              <div className="pkg-header">
                <h3>{pkg.name}</h3>
                <p
                  className="pkg-subtitle"
                  style={{ margin: "5px 0 15px 0", opacity: "0.9" }}
                >
                  {pkg.subtitle}
                </p>
                <div
                  className="pkg-price"
                  style={{
                    display: "inline-block",
                    padding: "5px 20px",
                    borderRadius: "50px",
                    background: "rgba(0,0,0,0.2)",
                  }}
                >
                  ৳ {pkg.price}
                </div>
              </div>

              <div className="pkg-body">
                {pkg.features.map((feature, idx) => (
                  <div
                    className="pkg-info-item"
                    key={idx}
                    style={{
                      display: "flex",
                      gap: "12px",
                      paddingBottom: "12px",
                      borderBottom: "1px dashed #e2e8f0",
                    }}
                  >
                    <i
                      className={feature.icon}
                      style={{
                        color: "#10b981",
                        width: "20px",
                        textAlign: "center",
                        marginTop: "3px",
                      }}
                    ></i>
                    <div>{feature.text}</div>
                  </div>
                ))}
              </div>

              <div className="pkg-footer">
                <button
                  className="book-pkg-btn"
                  onClick={() =>
                    handleBookNow(`${pkg.name} উমরাহ প্যাকেজ (৳${pkg.price})`)
                  }
                >
                  প্রি-বুকিং করুন <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* উমরাহ প্যাকেজের বিশেষ দ্রষ্টব্য */}
        <div
          className="food-alert-box animate-fade-up delay-4"
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "15px",
            background: "#fffbeb",
            borderLeft: "4px solid #f59e0b",
            padding: "20px",
            borderRadius: "0 10px 10px 0",
          }}
        >
          <i
            className="fa-solid fa-circle-exclamation"
            style={{ fontSize: "1.5rem", color: "#f59e0b" }}
          ></i>
          <div style={{ color: "#92400e", lineHeight: "1.6" }}>
            <strong>বিশেষ দ্রষ্টব্য:</strong> প্রদর্শিত সকল উমরাহ প্যাকেজের
            মূল্য পরিবর্তনশীল। হোটেলের প্রাপ্যতা ও ভাড়া, এয়ারফেয়ার, সৌদি
            রিয়ালের বিনিময় হার এবং অন্যান্য অপারেশনাল ব্যয়ের পরিবর্তনের কারণে
            প্যাকেজের মূল্য সময়ভেদে কিছুটা বৃদ্ধি বা হ্রাস পেতে পারে। তাই
            চূড়ান্ত মূল্য ও সকল সেবার বিবরণ বুকিংয়ের পূর্বে পারস্পরিক আলোচনা ও
            নিশ্চিতকরণের মাধ্যমে নির্ধারণ করা হবে।
          </div>
        </div>
      </div>

      {/* প্রি-বুকিং মোডাল (একটাই মোডাল দুই সেকশনের জন্য কাজ করবে) */}
      <QuickBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPackage={selectedPackage}
      />
    </section>
  );
};

export default Packages;
