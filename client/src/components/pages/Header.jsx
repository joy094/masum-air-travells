//src/components/pages/Header.jsx

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/auth";
import { useCart } from "../../context/cart";
import { toast } from "react-toastify";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Search from "./Search";
import "./Header.css"; // Header এর জন্য আলাদা CSS ফাইল

//Header Components

const Header = () => {
  const [auth, setAuth] = useAuth();
  const [cart] = useCart();
  const [isOpen, setIsOpen] = useState(false); // মোবাইল মেনু স্ট্যাটাস
  const [categories, setCategories] = useState([]); // ক্যাটাগরি স্টেট

  // সব ক্যাটাগরি ডাটাবেজ থেকে আনার ফাংশন
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) {
        setCategories(data?.category);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  const handleLogout = () => {
    setAuth({ ...auth, user: null, token: "" });
    localStorage.removeItem("auth");
    toast.success("Logout successful");
  };

  return (
    <>
      <nav>
        <div className="logo">
          <i className="fa-solid fa-hands-praying" />
          SABEEL
        </div>
        <ul className="nav-links">
          <li>
            <a href="#home">হোম</a>
          </li>
          <li>
            <a href="#about">আমাদের সম্পর্কে</a>
          </li>
          <li>
            <a href="#activities">কার্যক্রম</a>
          </li>
          <li>
            <a href="#gallery">গ্যালারি</a>
          </li>
          <li>
            <a href="#blog">ব্লগ</a>
          </li>
        </ul>
        <a href="#donation" className="btn-donate-main">
          ডোনেশন
        </a>
        {/* Mobile Top Actions */}
        <div className="top-actions">
          <button className="icon-btn">
            <i className="fa-solid fa-magnifying-glass" />
          </button>
          <button className="icon-btn">
            <i className="fa-solid fa-bell" />
            <span className="badge-dot" />
          </button>
          <button className="icon-btn">
            <i className="fa-solid fa-user-circle" />
          </button>
        </div>
      </nav>

      {/* Bottom Navigation (Mobile Only) */}
      <div className="bottom-nav">
        <a href="#home" className="bottom-nav-item active">
          <i className="fa-solid fa-house" />
          <span>হোম</span>
        </a>
        <a href="#activities" className="bottom-nav-item">
          <i className="fa-solid fa-grid-2" />
          <i className="fa-solid fa-layer-group" />
          <span>কার্যক্রম</span>
        </a>
        <a href="#donation" className="bottom-nav-item donate-center">
          <i
            className="fa-solid fa-hand-holding-heart"
            style={{ fontSize: "1.5rem" }}
          />
        </a>
        <a href="#gallery" className="bottom-nav-item">
          <i className="fa-solid fa-images" />
          <span>গ্যালারি</span>
        </a>
        <a href="#about" className="bottom-nav-item">
          <i className="fa-solid fa-circle-info" />
          <span>আমাদের</span>
        </a>
      </div>
    </>
  );
};
export default Header;
