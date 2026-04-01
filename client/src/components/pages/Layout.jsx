//src/components/pages/Layout.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/auth";
import { useCart } from "../../context/cart";
import { toast } from "react-toastify";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Don't forget the CSS!

import Header from "./Header";
import Footer from "./Footer";



// Layout Component
export const Layout = ({ children, title = "Barakahmart" }) => {
  const [cart] = useCart();
  const [auth] = useAuth();

  return (
    <div className="layout-wrapper">
      <Header />

      <main className="main-content" style={{ minHeight: "80vh" }}>
        {children}
      </main>

      <ToastContainer autoClose={2000} />
      <Footer />
    </div>
  );
};

export default Layout;
