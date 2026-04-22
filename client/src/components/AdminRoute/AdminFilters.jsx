import React from "react";
import "./AdminFilters.css";

const AdminFilters = ({
  dateFilter,
  setDateFilter,
  fundFilter,
  setFundFilter,
}) => {
  return (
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
          <option value="general_fund">সাধারন তহবিল</option>
          <option value="sadakah">সাদাকাহ</option>
          <option value="zakat">জাকাত</option>
          <option value="library">লাইব্রেরি</option>
          <option value="dawah_research"> দাওয়া ও রিসার্চ</option>
          <option value="land_purchase">জমি ক্রয়</option>
          <option value="land_purchase">শিক্ষা প্রতিষ্ঠান</option>
          <option value="land_purchase"> বৃক্ষরোপন</option>
          <option value="land_purchase">জরুরী দুর্যোগ তহবিল</option>

          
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
  );
};

export default AdminFilters;
