import React from "react";
import { useAuth } from "../../context/auth";
import { useCart } from "../../context/cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Outlet } from "react-router-dom"; // এটি যোগ করা হয়েছে

import Header from "./Header";
import Footer from "./Footer";

export const Layout = ({ children, title = "Sabell_Donation" }) => {
  const [cart] = useCart();
  const [auth] = useAuth();

  return (
    <div className="layout-wrapper">
      <Header />

      <main className="main-content" style={{ minHeight: "80vh" }}>
        {/* যদি সরাসরি children পাঠানো হয় সেটা দেখাবে, নাহলে রাউটারের Outlet দেখাবে */}
        {children ? children : <Outlet />}
      </main>

      <ToastContainer autoClose={2000} />
      <Footer />
    </div>
  );
};

export default Layout;
