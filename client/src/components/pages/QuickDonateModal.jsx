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
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>তহবিল সিলেক্ট করুন</label>
            <select
              value={fund}
              onChange={(e) => setFund(e.target.value)}
              required
            >
              {/* ভ্যালুগুলো ইংরেজি করা হয়েছে যাতে ডাটাবেস এরর না দেয় */}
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
              <div className="form-group">
                <input
                  type="text"
                  placeholder="আপনার নাম"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="ফোন নম্বর অথবা ইমেইল"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <input
              type="number"
              placeholder="টাকার পরিমাণ (৳)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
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
