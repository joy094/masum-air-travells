import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-overlay">
          <h1>সবিল আল-খায়ের ফাউন্ডেশন</h1>
          <p>মানবতার সেবায়, ইসলামের পথে</p>
        </div>
      </div>

      <div className="about-content">
        <div className="about-section">
          <div className="about-text">
            <h2>আমাদের লক্ষ্য</h2>
            <p>
              সবিল আল-খায়ের একটি অলাভজনক ইসলামিক ডোনেশন প্ল্যাটফর্ম। আমাদের মূল
              লক্ষ্য হলো সমাজে পিছিয়ে পড়া মানুষের পাশে দাঁড়ানো এবং ইসলামের সঠিক
              শিক্ষা অনুযায়ী জাকাত ও সাদাকাহর সঠিক বণ্টন নিশ্চিত করা। আমরা
              বিশ্বাস করি, ক্ষুদ্র ক্ষুদ্র দানই পারে একটি সুন্দর ও বৈষম্যহীন
              সমাজ গড়তে।
            </p>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1532352255823-418330768421?q=80&w=500&auto=format&fit=crop"
              alt="Islamic Charity"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-box">
            <h3>১০০%</h3>
            <p>স্বচ্ছতা</p>
          </div>
          <div className="stat-box">
            <h3>৫০০০+</h3>
            <p>উপকারভোগী</p>
          </div>
          <div className="stat-box">
            <h3>২৪/৭</h3>
            <p>সহযোগিতা</p>
          </div>
        </div>

        <div className="about-section reverse">
          <div className="about-text">
            <h2>আমরা যেভাবে কাজ করি</h2>
            <p>
              আমরা সরাসরি মাঠ পর্যায়ে গিয়ে প্রকৃত অভাবীদের চিহ্নিত করি। শিক্ষা,
              চিকিৎসা এবং খাদ্য সহায়তার পাশাপাশি আমরা এতিমখানা ও মসজিদ ফান্ডের
              উন্নয়নে নিরলসভাবে কাজ করে যাচ্ছি। প্রতিটি দানের হিসাব আমাদের
              সিস্টেমে সংরক্ষিত থাকে এবং দাতা যেকোনো সময় তার প্রোফাইল থেকে তা
              দেখতে পারেন।
            </p>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1597284894648-9f5d3f752a41?q=80&w=500&auto=format&fit=crop"
              alt="Helping Hand"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
