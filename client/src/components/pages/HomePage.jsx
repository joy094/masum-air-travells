import React from "react";
import Hero from "./Hero";
import Activities from "./Activities";
 import "./HomePage.css"; // আপনার জয়েন বা অন্যান্য স্টাইলের জন্য

const Home = () => {
  return (
    <>
      <Hero />
      <Activities />

      {/* Join Us Section */}
      <section
        className="section-padding text-center"
        style={{ background: "white" }}
      >
        <div className="section-header">
          <h2>আমাদের সাথে যুক্ত হতে</h2>
          <div className="divider"></div>
        </div>
        <div className="join-flex">
          <button className="join-btn">দাতা হিসেবে</button>
          <button className="join-btn">স্বেচ্ছাসেবক</button>
          <button className="join-btn">ক্যারিয়ার</button>
        </div>
      </section>
    </>
  );
};

export default Home;
