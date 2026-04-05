//src/components/AdminRoute/AdminDashboard.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/auth";
import * as XLSX from "xlsx";
import "./AdminDashboard.css";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [auth] = useAuth();
  const [stats, setStats] = useState({
    totalDonations: 0,
    totalAmount: 0,
    totalUsers: 0,
    fundWise: [],
  });
  const [donations, setDonations] = useState([]);

  // --- নতুন স্টেটসমূহ (পেজিনেশন ও সার্চের জন্য) ---
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  // ... অন্যান্য স্টেটের সাথে এগুলো যোগ করুন
  const [filteredDonations, setFilteredDonations] = useState([]);
  const [dateFilter, setDateFilter] = useState(""); // তারিখের জন্য
  const [fundFilter, setFundFilter] = useState("All"); // খাতের জন্য

  // ১. ডাটা নিয়ে আসা (সার্চ এবং পেজ প্যারামিটারসহ)
  const getAdminStats = async () => {
    try {
      // ব্যাকএন্ডে কুয়েরি পাঠানো হচ্ছে
      const { data } = await axios.get(
        `/api/v1/donation/admin/stats?page=${page}&search=${search}`,
      );
      if (data?.success) {
        setStats(data.stats);
        setDonations(data.allDonations);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.log("Admin Stats Error", error);
    }
  };

  // পেজ নম্বর বা সার্চ কি-ওয়ার্ড পরিবর্তন হলে অটো ডাটা লোড হবে
  useEffect(() => {
    getAdminStats();
  }, [page, search]);

  // ২. ফিল্টার লজিক (তারিখ এবং খাত অনুযায়ী)
  useEffect(() => {
    let tempDonations = [...donations];

    // ১. খাতের (Fund) মাধ্যমে ফিল্টার
    if (fundFilter !== "All") {
      tempDonations = tempDonations.filter((d) => d.fund === fundFilter);
    }

    // ২. তারিখের মাধ্যমে ফিল্টার
    if (dateFilter) {
      tempDonations = tempDonations.filter((d) => {
        const donationDate = new Date(d.createdAt).toISOString().split("T")[0];
        return donationDate === dateFilter;
      });
    }

    setFilteredDonations(tempDonations);
  }, [dateFilter, fundFilter, donations]);

  // ২. স্ট্যাটাস আপডেট লজিক
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const { data } = await axios.put(`/api/v1/donation/update-status/${id}`, {
        status: newStatus,
      });
      if (data?.success) {
        toast.success("স্ট্যাটাস আপডেট হয়েছে");
        getAdminStats();
      }
    } catch (error) {
      console.log(error);
      toast.error("আপডেট করতে সমস্যা হয়েছে");
    }
  };

  // ৩. এক্সেল এক্সপোর্ট (বর্তমানে স্ক্রিনে থাকা ডাটা এক্সপোর্ট হবে)
  const exportToExcel = () => {
    if (donations.length === 0) {
      return toast.error("ডাউনলোড করার মতো কোনো ডাটা নেই");
    }

    const excelData = donations.map((d, index) => ({
      "ক্রমিক নং": index + 1,
      তারিখ: new Date(d.createdAt).toLocaleDateString("bn-BD"),
      "দাতার নাম": d.name,
      "ফোন নম্বর": d.phone,
      "পরিমাণ (৳)": d.amount,
      "তহবিল/খাত": d.fund,
      "পেমেন্ট মেথড": d.paymentMethod || "Manual",
      "ট্রানজেকশন আইডি": d.transactionId || "N/A",
      স্ট্যাটাস: d.status === "Success" ? "সফল" : "পেন্ডিং",
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const wscols = [
      { wch: 10 },
      { wch: 15 },
      { wch: 25 },
      { wch: 15 },
      { wch: 15 },
      { wch: 20 },
      { wch: 15 },
      { wch: 25 },
      { wch: 12 },
    ];
    worksheet["!cols"] = wscols;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Donation_Table");
    XLSX.writeFile(
      workbook,
      `Sabeel_Report_${new Date().toLocaleDateString()}.xlsx`,
    );
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div className="title-section">
          <h1>অ্যাডমিন ড্যাশবোর্ড</h1>
          <p>সবিল আল-খায়ের ডোনেশন রিপোর্ট ম্যানেজমেন্ট</p>
        </div>
        <button className="export-btn" onClick={exportToExcel}>
          <i className="fa-solid fa-file-excel"></i> এক্সেল রিপোর্ট ডাউনলোড
        </button>
      </div>

      {/* স্ট্যাটাস কার্ডস */}
      <div className="admin-stats-grid">
        <div className="stat-item card-total">
          <i className="fa-solid fa-sack-dollar"></i>
          <div className="text">
            <span>মোট সংগ্রহ</span>
            <h3>৳ {stats.totalAmount}</h3>
          </div>
        </div>
        <div className="stat-item card-users">
          <i className="fa-solid fa-users"></i>
          <div className="text">
            <span>মোট দাতা</span>
            <h3>{stats.totalUsers} জন</h3>
          </div>
        </div>
        <div className="stat-item card-count">
          <i className="fa-solid fa-heart-pulse"></i>
          <div className="text">
            <span>মোট দানের সংখ্যা</span>
            <h3>{stats.totalDonations} টি</h3>
          </div>
        </div>
      </div>

      {/* সার্চ কন্ট্রোল */}
      <div className="admin-controls">
        <div className="search-box">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            placeholder="নাম বা ফোন নম্বর দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); // সার্চ করলে আবার ১ম পেজ থেকে শুরু হবে
            }}
          />
        </div>
      </div>

      <div className="filter-container">
        <div className="filter-box">
          <label>তারিখ দিয়ে খুঁজুন:</label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-box">
          <label>তহবিল দিয়ে ফিল্টার:</label>
          <select
            value={fundFilter}
            onChange={(e) => setFundFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">সব তহবিল</option>
            {/* আপনার তহবিলগুলোর নাম এখানে দিন */}
            <option value="যাকাত">যাকাত</option>
            <option value="সাদাকাহ">সাদাকাহ</option>
            <option value="এতিমখানা">এতিমখানা</option>
          </select>
        </div>

        <button
          className="reset-btn"
          onClick={() => {
            setDateFilter("");
            setFundFilter("All");
          }}
        >
          রিসেট করুন
        </button>
      </div>

      {/* এখন টেবিলের ভেতর 'donations' এর বদলে 'filteredDonations' ম্যাপ করুন */}
      <tbody>
        {filteredDonations?.map((d) => (
          <tr key={d._id}>...</tr>
        ))}
      </tbody>

      {/* টেবিল লিস্ট */}
      <div className="donation-table-container">
        <h3>সাম্প্রতিক ডোনেশন তালিকা</h3>
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>তারিখ</th>
                <th>দাতা</th>
                <th>ফোন</th>
                <th>পরিমাণ</th>
                <th>খাত</th>
                <th>পেমেন্ট</th>
                <th>স্ট্যাটাস</th>
                <th>অ্যাকশন</th>
              </tr>
            </thead>
            <tbody>
              {donations?.map((d) => (
                <tr key={d._id}>
                  <td>{new Date(d.createdAt).toLocaleDateString("bn-BD")}</td>
                  <td>
                    <b>{d.name}</b>
                  </td>
                  <td>{d.phone}</td>
                  <td className="amount-col">৳{d.amount}</td>
                  <td>
                    <span className="fund-tag">{d.fund}</span>
                  </td>
                  <td>{d.paymentMethod}</td>
                  <td>
                    <span className={`status-badge ${d.status.toLowerCase()}`}>
                      {d.status === "Success" ? "সফল" : "পেন্ডিং"}
                    </span>
                  </td>
                  <td>
                    <select
                      value={d.status}
                      onChange={(e) =>
                        handleStatusUpdate(d._id, e.target.value)
                      }
                      className="status-select"
                    >
                      <option value="Pending">পেন্ডিং</option>
                      <option value="Success">সফল</option>
                      <option value="Cancelled">বাতিল</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* পেজিনেশন কন্ট্রোল */}
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="page-btn"
          >
            আগের পেজ
          </button>
          <span className="page-info">
            পেজ {page} এর {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="page-btn"
          >
            পরের পেজ
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
