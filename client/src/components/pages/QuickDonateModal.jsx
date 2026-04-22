//src/components/pages/QuickDonateModal.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../context/auth";
import { useNavigate } from "react-router-dom";
import "./QuickDonateModal.css";

const QuickDonateModal = ({ isOpen, onClose }) => {
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState(""); // ফোন বা ইমেইলের জন্য কমন স্টেট
  const [amount, setAmount] = useState("");
  // ডিফল্ট ভ্যালু ইংরেজি enum অনুযায়ী 'sadakah' করে দেওয়া হয়েছে
  const [fund, setFund] = useState("sadakah");
  const [loading, setLoading] = useState(false);

  // ইউজার লগইন থাকলে তার ডাটা দিয়ে স্টেট সিঙ্ক করা
  useEffect(() => {
    if (auth?.user) {
      setName(auth.user.name);
      setIdentifier(auth.user.phone || auth.user.email || "");
    }
  }, [auth?.user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const donationData = {
        name: auth?.user ? auth.user.name : name,
        identifier: auth?.user
          ? auth.user.phone || auth.user.email
          : identifier,
        amount,
        fund, // এখানে এখন 'sadakah', 'zakat' ইত্যাদি ভ্যালু যাবে
      };

      const { data } = await axios.post(
        "/api/v1/donation/create-donation",
        donationData,
      );

      if (data?.success) {
        if (!auth?.token && data?.token) {
          setAuth({
            ...auth,
            user: data.user,
            token: data.token,
          });
          localStorage.setItem("auth", JSON.stringify(data));
        }

        toast.success(data.message);
        setAmount("");
        if (!auth?.user) {
          setName("");
          setIdentifier("");
        }

        onClose();
        navigate("/dashboard/user");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "কিছু ভুল হয়েছে");
    } finally {
      setLoading(false);
    }
  };

 return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            {auth?.user
              ? `আস-সালামু আলাইকুম, ${auth.user.name.split(" ")[0]}`
              : "দ্রুত দান করুন"}
          </h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* ফান্ড সিলেক্ট ফিল্ড - এটি ফ্লোটিং হয় না সাধারণত, তাই স্ট্যান্ডার্ড রাখা হয়েছে */}
          <div className="form-group">
            <label className="select-label">তহবিল সিলেক্ট করুন</label>
            <select
              value={fund}
              onChange={(e) => setFund(e.target.value)}
              required
            >
              <option value="general_fund">সাধারণ তহবিল</option>
              <option value="sadakah">সাদাকাহ</option>
              <option value="zakat">জাকাত</option>
              <option value="library">লাইব্রেরি</option>
              <option value="dawah_research">দাওয়া ও রিসার্চ</option>
              <option value="land_purchase">জমি ক্রয়</option>
              <option value="education">শিক্ষা প্রতিষ্ঠান</option>
              <option value="tree_plantation">বৃক্ষরোপন</option>
              <option value="emergency_disaster">জরুরী দুর্যোগ তহবিল</option>
            </select>
          </div>

          {!auth?.user && (
            <>
              <div className="floating-group">
                <input
                  type="text"
                  id="name"
                  className="floating-input"
                  placeholder=" "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <label htmlFor="name" className="floating-label">আপনার নাম</label>
              </div>

              <div className="floating-group">
                <input
                  type="text"
                  id="identifier"
                  className="floating-input"
                  placeholder=" "
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
                <label htmlFor="identifier" className="floating-label">ফোন নম্বর অথবা ইমেইল</label>
              </div>
            </>
          )}

          <div className="floating-group">
            <input
              type="number"
              id="amount"
              className="floating-input"
              placeholder=" "
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <label htmlFor="amount" className="floating-label">টাকার পরিমাণ (৳)</label>
          </div>

          <button
            type="submit"
            className="submit-donate-btn"
            disabled={loading}
          >
            {loading ? "প্রসেসিং..." : "দান নিশ্চিত করুন"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuickDonateModal;
