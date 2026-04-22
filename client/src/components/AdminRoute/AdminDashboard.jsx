//src/components/AdminRoute/AdminDashboard.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/auth";
import * as XLSX from "xlsx";
import { toast } from "react-toastify";
import "./AdminDashboard.css";

// নতুন কম্পোনেন্টগুলো ইমপোর্ট করুন
import AdminSearch from "./AdminSearch";
import AdminFilters from "./AdminFilters";

const AdminDashboard = () => {
  const [auth] = useAuth();
  const [stats, setStats] = useState({
    totalDonations: 0,
    totalAmount: 0,
    totalUsers: 0,
    fundWise: [],
  });
  const [donations, setDonations] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [fundFilter, setFundFilter] = useState("All");

  // ইউজারের লগইন তথ্য থেকে আইডেন্টিফায়ার বের করা (ফোন বা ইমেইল)
  const userIdentifier = auth?.user?.email || auth?.user?.phone || "তথ্য নেই";
  const identifierType = auth?.user?.email ? "ইমেইল" : "ফোন নম্বর";
  

  // ডাটা নিয়ে আসা (সব ফিল্টারসহ সরাসরি ব্যাকএন্ড থেকে)
  const getAdminStats = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/donation/admin/stats?page=${page}&search=${search}&date=${dateFilter}&fund=${fundFilter}`,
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

  useEffect(() => {
    getAdminStats();
  }, [page, search, dateFilter, fundFilter]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const { data } = await axios.put(`/api/v1/donation/update-status/${id}`, {
        status: newStatus,
      });
      if (data?.success) {
        toast.success("স্ট্যাটাস আপডেট হয়েছে");
        getAdminStats();
      }
    } catch (error) {
      toast.error("আপডেট করতে সমস্যা হয়েছে");
    }
  };

  const exportToExcel = () => {
    if (donations.length === 0) return toast.error("কোনো ডাটা নেই");
    const excelData = donations.map((d, index) => ({
      "ক্রমিক নং": index + 1,
      তারিখ: new Date(d.createdAt).toLocaleDateString("bn-BD"),
      "দাতার নাম": d.name,
      "ফোন নম্বর": d.phone,
      "পরিমাণ (৳)": d.amount,
      "তহবিল/খাত": d.fund,
      "পেমেন্ট মেথড": d.paymentMethod || "Manual",
      স্ট্যাটাস: d.status === "Success" ? "সফল" : "পেন্ডিং",
    }));
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Donations");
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
  <p>লগইন করা আছে: <b>{userIdentifier}</b> ({identifierType})</p>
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

      {/* আলাদা করা কম্পোনেন্টগুলো */}
      <AdminSearch search={search} setSearch={setSearch} setPage={setPage} />

      <AdminFilters
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        fundFilter={fundFilter}
        setFundFilter={setFundFilter}
      />

      {/* টেবিল লিস্ট */}
      <div className="donation-table-container">
        <h3>সাম্প্রতিক ডোনেশন তালিকা</h3>
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>তারিখ</th>
                <th>দাতা</th>
                {/* হেডারে ডাইনামিক লেখা */}
                <th>ফোন / ইমেইল</th>
                <th>পরিমাণ</th>
                <th>খাত</th>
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
    
    {/* এখানে লজিকটি খেয়াল করুন: EM- থাকলে ইমেইল দেখাবে, নাহলে ফোন */}
    <td>
      {d.phone?.startsWith("EM-") ? d.email : d.phone || d.email}
    </td>

    <td className="amount-col">৳{d.amount}</td>
    <td>
      <span className="fund-tag">{d.fund}</span>
    </td>
    <td>
      <span className={`status-badge ${d.status.toLowerCase()}`}>
        {d.status === "Success" ? "সফল" : d.status === "Pending" ? "পেন্ডিং" : "বাতিল"}
      </span>
    </td>
    <td>
      <select
        value={d.status}
        onChange={(e) => handleStatusUpdate(d._id, e.target.value)}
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

        {/* পেজিনেশন */}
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
