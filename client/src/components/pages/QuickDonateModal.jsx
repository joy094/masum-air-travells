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
  const [fund, setFund] = useState("সাদাকাহ");
  const [loading, setLoading] = useState(false);

  // ইউজার লগইন থাকলে তার ডাটা দিয়ে স্টেট সিঙ্ক করা
  useEffect(() => {
    if (auth?.user) {
      setName(auth.user.name);
      // ইউজার যা দিয়ে লগইন করেছে (ফোন বা ইমেইল) সেটিই আইডেন্টিফায়ার হিসেবে থাকবে
      setIdentifier(auth.user.phone || auth.user.email || "");
    }
  }, [auth?.user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const donationData = {
        // লগইন থাকলে প্রোফাইলের নাম, না থাকলে ইনপুট বক্সের নাম
        name: auth?.user ? auth.user.name : name,
        // লগইন থাকলে প্রোফাইলের ফোন/ইমেইল, না থাকলে ইনপুটের আইডেন্টিফায়ার
        identifier: auth?.user
          ? auth.user.phone || auth.user.email
          : identifier,
        amount,
        fund,
      };

      const { data } = await axios.post(
        "/api/v1/donation/create-donation",
        donationData,
      );

      if (data?.success) {
        // অটো-লগইন লজিক (যদি নতুন গেস্ট হয়)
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
        if (!auth?.user) {
          setName("");
          setIdentifier("");
        }

        onClose();
        navigate("/dashboard/user");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "কিছু ভুল হয়েছে");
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
              <option value=" সাধারন তহবিল"> সাধারন তহবিল</option>
              <option value="সাদাকাহ">সাদাকাহ</option>
              <option value="জাকাত">জাকাত</option>
              <option value="লাইব্রেরি ">লাইব্রেরি </option>
              <option value=" দাওয়া ও রিসার্চ "> দাওয়া ও রিসার্চ </option>
              <option value="জমি ক্রয়">জমি ক্রয়</option>
              <option value="শিক্ষা প্রতিষ্ঠান ">শিক্ষা প্রতিষ্ঠান </option>
              <option value=" বৃক্ষরোপন"> বৃক্ষরোপন</option>
              <option value="জরুরী দুর্যোগ তহবিল">জরুরী দুর্যোগ তহবিল</option>

              {/* <option value="এতিমখানা">এতিমখানা</option> */}
              {/* <option value="মসজিদ ফান্ড">মসজিদ ফান্ড</option>
              <option value="ত্রাণ">ত্রাণ</option>
              <option value="অন্যান্য">অন্যান্য</option> */}
            </select>
          </div>
          {/* ইউজার লগইন না থাকলে নাম এবং আইডি ইনপুট দেখাবে */}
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
