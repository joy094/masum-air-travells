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
      </div>

      {/* ছোট সাইজের ইনফো কার্ডস */}
      <div className="ms-cards">
        <div
          className={`ms-card ${formData.membershipType === "আজীবন সদস্য" ? "active-gold" : ""}`}
        >
          <i className="fa-solid fa-infinity"></i>
          <h3>আজীবন সদস্য</h3>
          <h2 className="ms-price">৳৩,০০,০০০</h2>
        </div>

        <div
          className={`ms-card ${formData.membershipType === "সাধারণ সদস্য" ? "active-green" : ""}`}
        >
          <i className="fa-solid fa-user-check"></i>
          <h3>সাধারণ সদস্য</h3>
          <h2 className="ms-price">৳১,০০,০০০</h2>
        </div>
      </div>

      {/* মেম্বারশিপ আবেদন ফরম */}
      <div className="ms-form-container">
        <form onSubmit={handleSubmit}>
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
                আজীবন
              </label>
              <label>
                <input
                  type="radio"
                  name="m-type"
                  value="সাধারণ সদস্য"
                  checked={formData.membershipType === "সাধারণ সদস্য"}
                  onChange={(e) =>
                    setFormData({ ...formData, membershipType: e.target.value })
                  }
                />{" "}
                সাধারণ
              </label>
            </div>
          </div>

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
