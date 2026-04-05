// src/components/pages/QuickDonateModal.jsx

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
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [fund, setFund] = useState("সাদাকাহ");
  const [loading, setLoading] = useState(false);

  // ইউজার লগইন থাকলে তার ডাটা দিয়ে স্টেট আপডেট করে রাখা
  useEffect(() => {
    if (auth?.user) {
      setName(auth.user.name);
      setPhone(auth.user.phone);
    }
  }, [auth?.user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      // আমরা নিশ্চিত হচ্ছি যে লগইন থাকলে যেন লগইন করা তথ্যই যায়
      const donationData = {
        name: auth?.user ? auth.user.name : name,
        phone: auth?.user ? auth.user.phone : phone,
        amount,
        fund,
      };

      const { data } = await axios.post(
        "/api/v1/donation/create-donation",
        donationData,
      );

      if (data?.success) {
        // যদি গেস্ট হয় এবং নতুন টোকেন আসে, তবেই অটো-লগইন হবে
        if (!auth?.token && data?.token) {
          setAuth({
            ...auth,
            user: data.user,
            token: data.token,
          });
          localStorage.setItem("auth", JSON.stringify(data));
        }

        toast.success(data.message);

        // ইনপুট রিসেট
        setAmount("");
        setFund("সাদাকাহ");
        if (!auth?.user) {
          setName("");
          setPhone("");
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
            {" "}
            &times;{" "}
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
              <option value="জাকাত">জাকাত</option>
              <option value="সাদাকাহ">সাদাকাহ</option>
              <option value="এতিমখানা">এতিমখানা</option>
              <option value="মসজিদ ফান্ড">মসজিদ ফান্ড</option>
              <option value="ত্রাণ">ত্রাণ</option>
              <option value="অন্যান্য">অন্যান্য</option>
            </select>
          </div>

          {/* লগইন না থাকলে এই দুটি ফিল্ড দেখাবে */}
          {!auth?.user && (
            <>
              <input
                type="text"
                placeholder="আপনার নাম"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="number"
                placeholder="ফোন নাম্বার"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </>
          )}

          <input
            type="number"
            placeholder="টাকার পরিমাণ (৳)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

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
