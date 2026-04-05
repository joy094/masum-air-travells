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
  );
};

export default AdminFilters;
