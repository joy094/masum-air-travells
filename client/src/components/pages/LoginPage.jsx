import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/auth";
import "./LoginPage.css";

const Login = () => {
  // ফোন এবং ইমেইল দুটোর জন্যই একটি কমন স্টেট
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [auth, setAuth] = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  // ওটিপি পাঠানোর ফাংশন
  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      // ব্যাকএন্ডে identifier হিসেবে ডাটা পাঠানো হচ্ছে
      const { data } = await axios.post("/api/v1/auth/send-otp", {
        identifier,
      });
      if (data?.success) {
        toast.success(data.message);
        setStep(2);
      }
    } catch (error) {
      if (error.response?.data?.notRegistered) {
        toast.info(
          "আপনার এই তথ্যটি নিবন্ধিত নয়। লগইন করতে প্রথমে অন্তত একবার 'দ্রুত দান' করুন, আপনার প্রোফাইল অটোমেটিক তৈরি হয়ে যাবে।",
          { autoClose: 8000, position: "top-center" },
        );
      } else {
        toast.error(error.response?.data?.message || "কিছু ভুল হয়েছে");
      }
    }
  };

  // ওটিপি ভেরিফাই লজিক
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/v1/auth/verify-otp", {
        identifier,
        otp,
      });
      if (data?.success) {
        toast.success(data.message);
        setAuth({
          ...auth,
          user: data.user,
          token: data.token,
        });
        localStorage.setItem("auth", JSON.stringify(data));

        if (data?.user?.role === 1) {
          navigate("/dashboard/admin");
        } else {
          navigate(location.state || "/dashboard/user");
        }
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "ভুল ওটিপি, আবার চেষ্টা করুন",
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <div className="icon-circle">
            <i
              className={`fa-solid ${step === 1 ? "fa-user-lock" : "fa-shield-halved"}`}
            ></i>
          </div>
          <h2>{step === 1 ? "লগইন করুন" : "ওটিপি যাচাই করুন"}</h2>
          <p>
            {step === 1
              ? "আপনার ফোন বা ইমেইল দিয়ে শুরু করুন"
              : `${identifier} এ পাঠানো কোডটি লিখুন`}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="fade-in">
            <div className="input-field">
              <label>ফোন নম্বর অথবা ইমেইল</label>
              <div className="input-wrapper">
                <i className="fa-solid fa-id-card"></i>
                <input
                  type="text" style={{ fontSize: "13px" , fontFamily: "Hind Siliguri, sans-serif" }}
                  placeholder="017XXXXXXXX / example@mail.com"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="login-submit-btn">
              ওটিপি পাঠান
            </button>

            <div className="login-info-note">
              <i className="fa-solid fa-circle-info"></i>
              <p>
                আমাদের এখানে আলাদা রেজিস্ট্রেশন করার প্রয়োজন নেই। প্রথমবার
                <b> 'দ্রুত দান'</b> করলেই আপনার প্রোফাইল তৈরি হয়ে যাবে।
              </p>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="fade-in">
            <div className="input-field">
              <label>৪ ডিজিটের ওটিপি</label>
              <div className="otp-wrapper">
                <input
                  type="text"
                  maxLength="4"
                  placeholder="X X X X"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  autoFocus
                />
              </div>
            </div>
            <button type="submit" className="login-submit-btn">
              ভেরিফাই করুন
            </button>
            <p className="resend-text" onClick={() => setStep(1)}>
              ভুল তথ্য? পরিবর্তন করুন
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
