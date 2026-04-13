//src/components/AdminRoute/AdminRoute.jsx

import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import { Outlet } from "react-router-dom";
import axios from "axios";
import Spinner from "../Spinner";

export default function AdminRoute() {
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(true); // ডাটা চেক করার সময় লোডিং দেখাবে
  const [auth] = useAuth();

  useEffect(() => {
    const authCheck = async () => {
      try {
        // ব্যাকএন্ডের সেই /admin-auth রাউটটি কল করা হচ্ছে
        const res = await axios.get("/api/v1/auth/admin-auth");

        if (res.data.ok) {
          setOk(true);
        } else {
          setOk(false);
        }
      } catch (error) {
        console.log("Admin Check Error", error);
        setOk(false);
      } finally {
        setLoading(false); // চেক শেষ হলে লোডিং বন্ধ
      }
    };

    // যদি টোকেন থাকে তবেই চেক করবে, নাহলে সরাসরি লোডিং ফলস করে দেবে
    if (auth?.token) {
      authCheck();
    } else {
      setLoading(false);
      setOk(false);
    }
  }, [auth?.token]);

  // ১. যখন চেক চলছে তখন স্পিনার দেখাবে
  if (loading) {
    return <Spinner path="" />;
  }

  // ২. চেক শেষ হওয়ার পর যদি অ্যাডমিন হয় (ok === true), তবেই ড্যাশবোর্ড (Outlet) দেখাবে
  // নাহলে ইউজারকে স্পিনার বা রিডাইরেক্ট করবে (যা আপনার স্পিনার কম্পোনেন্টে লিখা আছে)
  return ok ? <Outlet /> : <Spinner path="" />;
}
