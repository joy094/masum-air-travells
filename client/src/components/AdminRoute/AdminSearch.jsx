import React from "react";

const AdminSearch = ({ search, setSearch, setPage }) => {
  const styles = {
    adminControls: {
      display: "flex",
      justifyContent: "center",
      padding: "18px 20px",
      background: "#f9fafb",
      borderBottom: "1px solid #e5e7eb",
    },
    searchBox: {
      position: "relative",
      width: "100%",
      maxWidth: "460px",
    },
    icon: {
      position: "absolute",
      left: "14px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#6b7280",
      fontSize: "16px",
      pointerEvents: "none",
    },
    input: {
      width: "100%",
      padding: "12px 16px 12px 42px",
      borderRadius: "10px",
      border: "1px solid #d1d5db",
      background: "#ffffff",
      color: "#111827",
      fontSize: "15px",
      outline: "none",
      boxShadow: "0 1px 3px rgba(15, 23, 42, 0.08)",
    },
  };

  return (
    <div style={styles.adminControls}>
      <div style={styles.searchBox}>
        <i className="fa-solid fa-magnifying-glass" style={styles.icon}></i>
        <input
          type="text"
          placeholder="নাম  ফোন  নম্বর বা ইমেইল দিয়ে খুঁজুন..."
          value={search}
          style={styles.input}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>
    </div>
  );
};

export default AdminSearch;
