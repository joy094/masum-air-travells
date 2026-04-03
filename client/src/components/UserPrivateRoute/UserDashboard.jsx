// src/components/UserPrivateRoute/UserDashboard.jsx

import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import axios from "axios";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [auth] = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  // ইউজারের ডোনেশন হিস্ট্রি আনার ফাংশন
  const getDonations = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/donation/get-history/${auth?.user?.phone}`,
      );
      if (data?.success) {
        setDonations(data.donations);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auth?.user?.phone) getDonations();
  }, [auth?.user?.phone]);

  // মোট কত টাকা দান করেছে তার হিসাব
  const totalAmount = donations.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="dashboard-container">
      <div className="dashboard-wrapper">
        {/* কাস্টম হেডার সেকশন */}
        <div className="welcome-banner">
          <div className="user-info-top">
            <div className="avatar-circle">
              {auth?.user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="welcome-text">
              <h2>আস-সালামু আলাইকুম, {auth?.user?.name}</h2>
              <p>আপনার প্রোফাইলে স্বাগতম। আপনার ফোন: {auth?.user?.phone}</p>
            </div>
          </div>
        </div>

        {/* স্ট্যাটাস কার্ড সেকশন */}
        <div className="stats-grid">
          <div className="stat-card gold-border">
            <i className="fa-solid fa-hand-holding-dollar"></i>
            <div className="stat-info">
              <span>মোট দান</span>
              <h3>৳ {totalAmount}</h3>
            </div>
          </div>
          <div className="stat-card green-border">
            <i className="fa-solid fa-calendar-check"></i>
            <div className="stat-info">
              <span>দানের সংখ্যা</span>
              <h3>{donations.length} টি</h3>
            </div>
          </div>
          <div className="stat-card blue-border">
            <i className="fa-solid fa-clock-rotate-left"></i>
            <div className="stat-info">
              <span>সর্বশেষ দান</span>
              <h3>
                {donations.length > 0 ? `৳ ${donations[0].amount}` : "নেই"}
              </h3>
            </div>
          </div>
        </div>

        {/* রিসেন্ট ডোনেশন টেবিল */}
        <div className="history-section">
          <div className="history-header">
            <h3>সাম্প্রতিক দানের ইতিহাস</h3>
            <button className="view-all-btn">সব দেখুন</button>
          </div>

          <div className="table-responsive">
            {loading ? (
              <p className="loading-text">লোড হচ্ছে...</p>
            ) : donations.length > 0 ? (
              <table className="donation-table">
                <thead>
                  <tr>
                    <th>তারিখ</th>
                    <th>খাত/তহবিল</th>
                    <th>পরিমাণ</th>
                    <th>অবস্থা</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d, i) => (
                    <tr key={i}>
                      <td>
                        {new Date(d.createdAt).toLocaleDateString("bn-BD")}
                      </td>
                      <td>{d.fund}</td>
                      <td className="amount-td">৳ {d.amount}</td>
                      <td>
                        <span
                          className={`status-badge ${d.status.toLowerCase()}`}
                        >
                          {d.status === "Pending" ? "পেন্ডিং" : "সফল"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="no-data">
                <i className="fa-solid fa-folder-open"></i>
                <p>আপনি এখনো কোনো দান করেননি।</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
