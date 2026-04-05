import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Spinner.css";

const Spinner = ({ path = "login" }) => {
  const [count, setCount] = useState(3); // ৩ সেকেন্ড কাউন্টডাউন
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prevValue) => --prevValue);
    }, 1000);

    // কাউন্টডাউন ০ হলে রিডাইরেক্ট করবে
    count === 0 &&
      navigate(`/${path}`, {
        state: location.pathname,
      });

    return () => clearInterval(interval);
  }, [count, navigate, path, location]);

  return (
    <div className="spinner-container">
      <div className="spinner-content">
        <div className="loading-circle"></div>
        <h2 className="loading-text">যাচাই করা হচ্ছে... {count}</h2>
        <p>অনুমতি না থাকলে আপনাকে হোম পেজে নিয়ে যাওয়া হবে।</p>
      </div>
    </div>
  );
};

export default Spinner;
