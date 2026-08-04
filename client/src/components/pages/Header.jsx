// Header.jsx

import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth";
import { toast } from "react-toastify";
import axios from "axios";
import "./Header.css";
import QuickBookingModal from "./QuickBookingModal";

const Header = () => {
  const [auth, setAuth] = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // সাইড মেনু স্টেট
  const navigate = useNavigate();

  // লগআউট ফাংশন
  const handleLogout = () => {
    setAuth({ ...auth, user: null, token: "" });
    localStorage.removeItem("auth");
    toast.success("সফলভাবে লগআউট হয়েছে");
    setIsMenuOpen(false);
    navigate("/login");
  };

  return (
    <>
      <nav className="header-nav">
        {/* বাম পাশে মেনু আইকন (মোবাইলের জন্য) */}
        <div className="menu-toggle" onClick={() => setIsMenuOpen(true)}>
          <i className="fa-solid fa-bars-staggered" />
        </div>

        <Link to="/" className="logo">
          {/* <i className="fa-solid fa-hands-praying" /> */}
          <img src="/logo/orginal-logo.jpeg" alt="logo" />
          {/* SABEEL FOUNDATION */}
        </Link>

        {/* ডেস্কটপ মেনু */}
        <ul className="nav-links">
          <li>
            <NavLink to="/">হোম</NavLink>
          </li>

          <li>
            <NavLink to="/packages">প্যাকেজ</NavLink>
          </li>
          <li>
            <NavLink to="/about">আমাদের সম্পর্কে</NavLink>
          </li>
          <li>
            <NavLink to="/itinerary">হজ্জের আমলসমূহ</NavLink>
          </li>

          {/* <li>
            <NavLink to="/membership">সদস্যপদ</NavLink>
          </li> */}

          <li>
            <NavLink to="/gallery">গ্যালারি</NavLink>
          </li>

          <li>
            <NavLink to="/blog">ব্লগ</NavLink>
          </li>
          <li>
            <NavLink to="/contact">যোগাযোগ</NavLink>
          </li>
          <li>
            <NavLink to="/terms-and-conditions">শর্তাবলী</NavLink>
          </li>
          

          {/* প্রোফাইল এবং লগইন/লগআউট লজিক */}
          {auth?.user ? (
            <>
              {/* বড় স্ক্রিনে ড্যাশবোর্ড লিঙ্ক */}
              <li>
                <NavLink
                  to={
                    auth?.user?.role === 1
                      ? "/dashboard/admin"
                      : "/dashboard/user"
                  }
                >
                  <i className="fa-solid fa-gauge-high"></i> ড্যাশবোর্ড
                </NavLink>
              </li>
              <li className="logout-btn-link" onClick={handleLogout}>
                <i className="fa-solid fa-right-from-bracket"></i> লগআউট
              </li>
            </>
          ) : (
            <li>
              <NavLink to="/login">
                <i className="fa-solid fa-user"></i> লগইন
              </NavLink>
            </li>
          )}
        </ul>

        {/* <div className="nav-right">
          <button
            onClick={() => setShowModal(true)}
            className="btn-donate-main"
          >
            ডোনেশন
          </button>
        </div> */}
      </nav>

      {/* --- বাম পাশের সাইড মেনু (Drawer) --- */}
      <div className={`side-drawer ${isMenuOpen ? "open" : ""}`}>
        <div
          className="drawer-overlay"
          onClick={() => setIsMenuOpen(false)}
        ></div>
        <div className="drawer-content">
          <div className="drawer-header">
            <div className="sideBarLogo">
              {" "}
              <Link to="/" className="logo">
                <img
                  src="/logo/orginal-logo.jpeg"
                  alt="logo"
                  className="nav-logo-img"
                />
              </Link>
            </div>
            <i
              className="fa-solid fa-xmark"
              onClick={() => setIsMenuOpen(false)}
            ></i>
          </div>
          <ul className="drawer-links">
            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-home"></i>হোম
              </Link>
            </li>

            <li>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-circle-info"></i>আমাদের সম্পর্কে
              </Link>
            </li>
            <li>
              <Link to="/itinerary" onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-kaaba"></i>হজ্জের আমলসমূহ
              </Link>
            </li>

            {/* <li>
              <Link to="/membership " onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-user-check"></i> সদস্যপদ
              </Link>
            </li> */}
            <li>
              <Link to="/blog " onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-blog"></i> ব্লগ
              </Link>
            </li>

            <li>
              <Link to="/gallery" onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-image"></i> গ্যালারি
              </Link>
            </li> 
            <li>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                <i className="fa-solid fa-envelope"></i> যোগাযোগ
              </Link>
            </li>

            <li>
              <Link
                to="/terms-and-conditions"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="fa-solid fa-file-contract"></i> শর্তাবলী
              </Link>
            </li>

            {auth?.user ? (
              <li className="logout-btn-link" onClick={handleLogout}>
                {" "}
                <i className="fa-solid fa-right-from-bracket"></i>লগআউট
              </li>
            ) : (
              <li>
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <i className="fa-solid fa-user"></i>লগইন
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* --- Bottom Navigation --- */}
      <div className="bottom-nav">
        <NavLink to="/" className="bottom-nav-item">
          <i className="fa-solid fa-house" />
          <span>হোম</span>
        </NavLink>
        <NavLink to="/itinerary" className="bottom-nav-item">
          <i className="fa-solid fa-kaaba" />
          <span>ইটিনেরি</span>
        </NavLink>

        <div
          className="bottom-nav-item donate-center"
          onClick={() => setShowModal(true)}
        >
          <div className="donate-circle">
            <i className="fa-solid fa-calendar-check" />
          </div>
          <span>প্রি-বুকিং</span>
        </div>

        <NavLink to="/packages" className="bottom-nav-item">
          <i className="fa-solid fa-box-open" />
          <span>প্যাকেজ</span>
        </NavLink>

        {/* ডান পাশে একাউন্ট বাটন */}
        <NavLink
          to={
            auth?.user
              ? auth.user.role === 1
                ? "/dashboard/admin"
                : "/dashboard/user"
              : "/login"
          }
          className="bottom-nav-item"
        >
          {auth?.user ? (
            <div className="user-initial-avatar">
              {auth.user.name.charAt(0).toUpperCase()}
            </div>
          ) : (
            <i className="fa-solid fa-circle-user" />
          )}
          <span>{auth?.user ? "প্রোফাইল" : "একাউন্ট"}</span>
        </NavLink>
      </div>

      <QuickBookingModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default Header;
