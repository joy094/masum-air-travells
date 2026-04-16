import React, { useState } from "react";
import "./Membership.css";
import { toast } from "react-toastify";

const Membership = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    membershipType: "সাধারণ সদস্য", // ডিফল্ট সিলেকশন
    agreed: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreed) {
      return toast.error("শর্তাবলীতে টিক দিন");
    }
    console.log("Member Application:", formData);
    toast.success("আবেদনটি সফলভাবে জমা হয়েছে!");
  };

  return (
    <div className="membership-page">
      <div className="membership-header">
        <h1>সদস্যপদ আবেদন</h1>
        <p>সাবেল ফাউন্ডেশনের সদস্য হয়ে আর্তমানবতার সেবায় অংশ নিন</p>
      </div>

      {/* মেম্বারশিপ ইনফো কার্ডস */}
      <div className="plans-display">
        <div className="info-card lifetime">
          <div className="icon-box"><i className="fa-solid fa-infinity"></i></div>
          <h3>আজীবন সদস্য</h3>
          <h2 className="price">৳ ৩,০০,০০০</h2>
          <ul>
            <li><i className="fa-solid fa-check"></i> এককালীন পরিশোধযোগ্য।</li>
            <li><i className="fa-solid fa-check"></i> আজীবন সদস্যপদ সুবিধা।</li>
          </ul>
        </div>

        <div className="info-card general">
          <div className="icon-box"><i className="fa-solid fa-user-check"></i></div>
          <h3>সাধারণ সদস্য</h3>
          <h2 className="price">৳ ১,০০,০০০</h2>
          <ul>
            <li><i className="fa-solid fa-check"></i> এককালীন  পরিশোধযোগ্য।</li>
            <li><i className="fa-solid fa-check"></i> আজীবন সদস্যপদ সুবিধা।</li>
          </ul>
        </div>
      </div>

      {/* আবেদন ফরম সেকশন */}
      <div className="membership-form-container">
        <h3>সদস্যপদ আবেদন ফরম</h3>
        <form onSubmit={handleSubmit} className="actual-form">
          <div className="input-row">
            <div className="form-group">
              <label>পূর্ণ নাম</label>
              <input 
                type="text" 
                placeholder="আপনার নাম" 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="form-group">
              <label>ফোন নম্বর</label>
              <input 
                type="text" 
                placeholder="০১৭XXXXXXXX" 
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>ইমেইল</label>
            <input 
              type="email" 
              placeholder="example@mail.com" 
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required 
            />
          </div>

          {/* রেডিও বাটন সেকশন */}
          <div className="radio-selection">
            <label className="selection-label">সদস্যপদের ধরন নির্বাচন করুন:</label>
            <div className="radio-group">
              <label className="radio-item">
                <input 
                  type="radio" 
                  name="membership" 
                  value="আজীবন সদস্য" 
                  checked={formData.membershipType === "আজীবন সদস্য"}
                  onChange={(e) => setFormData({...formData, membershipType: e.target.value})}
                />
                <span className="radio-text">আজীবন সদস্য (৳৩,০০,০০০)</span>
              </label>
              <label className="radio-item">
                <input 
                  type="radio" 
                  name="membership" 
                  value="সাধারণ সদস্য" 
                  checked={formData.membershipType === "সাধারণ সদস্য"}
                  onChange={(e) => setFormData({...formData, membershipType: e.target.value})}
                />
                <span className="radio-text">সাধারণ সদস্য (৳১,০০,০০০)</span>
              </label>
            </div>
          </div>

          <div className="terms-check">
            <input 
              type="checkbox" 
              id="terms" 
              onChange={(e) => setFormData({...formData, agreed: e.target.checked})}
            />
            <label htmlFor="terms">আমি ফাউন্ডেশনের সকল শর্তাবলী মেনে সদস্য হতে ইচ্ছুক।</label>
          </div>

          <button type="submit" className="submit-membership">
            আবেদন জমা দিন <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Membership;