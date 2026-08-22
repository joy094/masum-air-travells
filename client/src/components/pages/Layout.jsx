import React, { useEffect } from "react";
import { useLocation, Outlet } from "react-router-dom"; // useLocation যোগ করা হয়েছে
import ReactPixel from "react-facebook-pixel"; // মেটা পিক্সেল প্যাকেজ

import { useAuth } from "../../context/auth";
import { useCart } from "../../context/cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./Header";
import Footer from "./Footer";

export const Layout = ({ children, title = "Masum Air Travels" }) => {
  const [cart] = useCart();
  const [auth] = useAuth();
  const location = useLocation(); // বর্তমান URL ট্র্যাক করার জন্য

  // ১. পিক্সেল ইনিশিয়ালাইজ এবং প্রথম পেজভিউ ট্র্যাক
  useEffect(() => {
    const options = {
      autoConfig: true,
      debug: false, // লাইভ সাইটে এটি false রাখাই ভালো
    };
    
    // আপনার আসল Pixel ID বসানো হয়েছে
    ReactPixel.init("2317325909098966", null, options);
    
    // সাইট রিলোড হলে পেজভিউ ফায়ার করবে
    ReactPixel.pageView();
  }, []);

  // ২. ইউজার এক পেজ থেকে অন্য পেজে গেলে পেজভিউ ট্র্যাক করার জন্য
  useEffect(() => {
    ReactPixel.pageView();
  }, [location.pathname]);

  return (
    <div className="layout-wrapper">
      <Header />

      <main className="main-content" style={{ minHeight: "80vh" }}>
        {/* যদি সরাসরি children পাঠানো হয় সেটা দেখাবে, নাহলে রাউটারের Outlet দেখাবে */}
        {children ? children : <Outlet />}
      </main>

      <ToastContainer autoClose={2000} />
      <Footer />
    </div>
  );
};

export default Layout;