import React from "react";
import "./Activities.css";

const activities = [
  { icon: "fa-mosque", title: "মাদরাসা" },
  { icon: "fa-book", title: "লাইব্রেরি" },
  // { icon: "fa-laptop-code", title: "সাবিল স্কিল ইনস্টিটিউট" },
  { icon: "fa-magnifying-glass", title: "দাওয়াহ ও রিসার্চ" },

  { icon: "fa-graduation-cap", title: "শিক্ষাবৃত্তি" },
  { icon: "fa-book-quran", title: "মক্তবভিত্তিক শিক্ষা" },
  { icon: "fa-briefcase", title: "দক্ষতাভিত্তিক উদ্যোক্তা" },
  // { icon: "fa-house-chimney-crack", title: "ত্রাণ ও পুনর্বাসন" },
  { icon: "fa-tree", title: "বৃক্ষরোপন" },
  { icon: "fa-mitten", title: "শীতবস্ত্র বিতরণ" },
  { icon: "fa-bowl-food", title: "ইফতার বিতরণ" },
  { icon: "fa-cow", title: "সবার জন্য কুরবানী" },
  // { icon: "fa-faucet-drip", title: "নলকূপ ও পানি শোধনাগার" },
];

const Activities = () => {
  return (
    <section className="section-padding activities-bg">
      <div className="section-header text-center">
        <h2>আমাদের কার্যক্রম</h2>
        <p className="sub-title">
          প্রকল্পসমূহের বিস্তারিত জানতে  ক্লিক করুন
        </p>
        <div className="divider"></div>
      </div>

      <div className="activities-grid">
        {activities.map((act, index) => (
          <div key={index} className="act-card">
            <i className={`fa-solid ${act.icon}`}></i>
            <p>{act.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Activities;
