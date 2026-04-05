import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import axios from "axios";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [auth] = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  // ১. ডাইনামিক আইডেন্টিফায়ার (ফোন অথবা ইমেইল)
  const identifier = auth?.user?.phone || auth?.user?.email;

  const getDonations = async () => {
    try {
      // ব্যাকএন্ডে আমরা এখন জাস্ট আইডেন্টিফায়ার পাঠাবো
      const { data } = await axios.get(
        `/api/v1/donation/get-history/${identifier}`,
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
    if (identifier) getDonations();
  }, [identifier]);

  const totalAmount = donations.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="dashboard-container">
      <div className="dashboard-wrapper">
        <div className="welcome-banner">
          <div className="user-info-top">
            <div className="avatar-circle">
              {auth?.user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="welcome-text">
              <h2>আস-সালামু আলাইকুম, {auth?.user?.name}</h2>
              {/* এখানেও লেখাটি ডাইনামিক করে দিলাম */}
              <p>
                আপনার নিবন্ধিত {auth?.user?.email ? "ইমেইল" : "ফোন নম্বর"}:{" "}
                <b>{identifier}</b>
              </p>
            </div>
          </div>
        </div>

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

        <div className="history-section">
          <div className="history-header">
            <h3>সাম্প্রতিক দানের ইতিহাস</h3>
            {/* আপনি চাইলে এখানে ফিল্টার বা ডাউনলোড বাটন দিতে পারেন */}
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
                          {d.status === "Pending"
                            ? "পেন্ডিং"
                            : d.status === "Success"
                              ? "সফল"
                              : "বাতিল"}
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
