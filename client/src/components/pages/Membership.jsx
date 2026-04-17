//src/components/pages/Membership.jsx

import React, { useState } from "react";
import "./Membership.css";
import { toast } from "react-toastify";

const Membership = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    membershipType: "সাধারণ সদস্য",
    agreed: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreed) return toast.error("শর্তাবলীতে টিক দিন");
    toast.success("আবেদনটি সফলভাবে জমা হয়েছে!");
  };

  return (
    <div className="ms-page">
      <div className="ms-header">
        <h1>সদস্যপদ আবেদন</h1>
        <p className="ms-intro-text">
          সাবিল ফাউন্ডেশনের নীতি ও আদর্শের সাথে একমত হয়ে আপনিও হতে পারেন আমাদের
          গর্বিত অংশীদার। মানবসেবার এই মহান যাত্রায় আজই দাতা বা আজীবন সদস্য
          হিসেবে যুক্ত হোন।
        </p>

        <div className="ms-info-highlights">
          <div className="info-item">
            <h4>আজীবন সদস্য</h4>
            <p>
              ফাউন্ডেশনের কল্যাণার্থে এককালীন <strong>৩ লক্ষ</strong> বা তার
              বেশি টাকা অনুদান প্রদান করে আপনি 'আজীবন সদস্য' হিসেবে আজীবন আমাদের
              সাথে থাকতে পারবেন।
            </p>
          </div>
          <div className="info-item">
            <h4> দাতা সদস্য</h4>
            <p>
              ফাউন্ডেশনের কল্যাণার্থে এককালীন <strong>১ লক্ষ</strong> বা তার
              বেশি টাকা অনুদান প্রদান করে আপনি 'দাতা সদস্য' পদ লাভ করবেন।
            </p>
          </div>
        </div>
      </div>

      {/* ছোট সাইজের ইনফো কার্ডস */}
      <div className="ms-cards">
        <div
          className={`ms-card ${formData.membershipType === "আজীবন সদস্য" ? "active-gold" : ""}`}
        >
          <div className="card-badge"></div>
          <i className="fa-solid fa-infinity"></i>
          <h3>আজীবন সদস্য</h3>
          <h2 className="ms-price">৳৩,০০,০০০</h2>
         
        </div>

        <div
          className={`ms-card ${formData.membershipType === "দাতা সদস্য" ? "active-green" : ""}`}
        >
          <div className="card-badge green"></div>
          <i className="fa-solid fa-user-check"></i>
          <h3>দাতা সদস্য</h3>
          <h2 className="ms-price">৳১,০০,০০০</h2>
          
        </div>
      </div>

      {/* মেম্বারশিপ আবেদন ফরম */}
      <div className="ms-form-container">
        <form onSubmit={handleSubmit}>
          <div className="ms-radio-box">
            <p>সদস্যপদের ধরন:</p>
            <div className="ms-radio-group">
              <label>
                <input
                  type="radio"
                  name="m-type"
                  value="আজীবন সদস্য"
                  checked={formData.membershipType === "আজীবন সদস্য"}
                  onChange={(e) =>
                    setFormData({ ...formData, membershipType: e.target.value })
                  }
                />{" "}
                আজীবন সদস্য
              </label>
              <label>
                <input
                  type="radio"
                  name="m-type"
                  value="দাতা সদস্য"
                  checked={formData.membershipType === "দাতা সদস্য"}
                  onChange={(e) =>
                    setFormData({ ...formData, membershipType: e.target.value })
                  }
                />{" "}
                দাতা সদস্য
              </label>
            </div>
          </div>
          <div className="ms-input-row">
            <input
              type="text"
              placeholder="আপনার নাম"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="ফোন নম্বর"
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
          </div>
          <input
            type="email"
            placeholder="ইমেইল অ্যাড্রেস"
            className="ms-full-input"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="পেশা"
            className="ms-full-input"
            onChange={(e) =>
              setFormData({ ...formData, occupation: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="ঠিকানা"
            className="ms-full-input"
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="মন্তব্য"
            className="ms-full-input"
            onChange={(e) =>
              setFormData({ ...formData, comment: e.target.value })
            }
          />{" "}
          {/* ঠিকানা ইনপুট ফিল্ড */}
          <div className="ms-check">
            <input
              type="checkbox"
              id="m-terms"
              onChange={(e) =>
                setFormData({ ...formData, agreed: e.target.checked })
              }
            />
            <label htmlFor="m-terms">
              আমি সকল শর্তাবলী মেনে সদস্য হতে ইচ্ছুক
            </label>
          </div>
          <button type="submit" className="ms-submit-btn">
            আবেদন সাবমিট করুন
          </button>
        </form>
      </div>
    </div>
  );
};

export default Membership;
