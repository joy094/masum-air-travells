import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../context/auth";
import "./QuickBookingModal.css";

const QuickBookingModal = ({ isOpen, onClose, selectedPackage }) => {
  const [auth] = useAuth(); // Auth context

  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState(""); // ফোন বা ইমেইল
  const [packageName, setPackageName] = useState("গ্রুপ-এ (৭,৩০,০০০/-)");
  const [travelersCount, setTravelersCount] = useState("1");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // ইউজার লগইন থাকলে এবং বাইরে থেকে প্যাকেজ সিলেক্ট করলে তা সিঙ্ক করা
  useEffect(() => {
    if (auth?.user) {
      setName(auth.user.name);
      setIdentifier(auth.user.phone || auth.user.email || "");
      if (auth.user.address) setAddress(auth.user.address);
    }
    if (selectedPackage) {
      setPackageName(selectedPackage);
    }
  }, [auth?.user, isOpen, selectedPackage]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      // Formspree-তে মেইলটি যেন সুন্দরভাবে গোছানো যায়, তাই ফিল্ডের নামগুলো পরিষ্কার করে দেওয়া হলো
      const bookingData = {
        "যাত্রীর নাম": auth?.user ? auth.user.name : name,
        "ফোন/ইমেইল": auth?.user
          ? auth.user.phone || auth.user.email
          : identifier,
        "প্যাকেজ নাম": packageName,
        "যাত্রীর সংখ্যা": travelersCount,
        "বর্তমান ঠিকানা": address,
      };

      // 🔴 নিচে YOUR_FORMSPREE_ID এর জায়গায় আপনার Formspree-এর ফর্ম আইডি বসিয়ে দিন
      const formspreeEndpoint = "https://formspree.io/f/mqerjerg";

      // Formspree API-তে ডাটা পাঠানো হচ্ছে
      const response = await axios.post(formspreeEndpoint, bookingData);

      // Formspree সফলভাবে ডাটা গ্রহণ করলে response.data.ok ট্রু (true) রিটার্ন করে
      if (response.data.ok) {
        toast.success("অভিনন্দন! আপনার প্রি-বুকিং সফলভাবে সম্পন্ন হয়েছে।");

        // ফর্ম রিসেট করা
        setTravelersCount("1");
        if (!auth?.user) {
          setName("");
          setIdentifier("");
          setAddress("");
        }

        onClose(); // ফর্ম সাবমিট হওয়ার পর মোডাল বন্ধ হয়ে যাবে
      }
    } catch (error) {
      toast.error(
        "দুঃখিত! নেটওয়ার্ক সমস্যা বা অন্য কোনো কারণে বুকিং সম্পন্ন হয়নি।",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            {auth?.user
              ? `আস-সালামু আলাইকুম, ${auth.user.name.split(" ")[0]}`
              : "মাছুম এয়ার ট্রাভেলস্ - প্রি-বুকিং"}
          </h3>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* প্যাকেজ সিলেক্ট ফিল্ড */}
          <div className="form-group">
            <label className="select-label">প্যাকেজ নির্বাচন করুন</label>
            <select
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              required
            >
              <option value="গ্রুপ-এ (৭,৩০,০০০/-)">
                গ্রুপ-এ (৭,৩০,০০০/-) - প্রিমিয়াম
              </option>
              <option value="গ্রুপ-বি (৬,৫০,০০০/-)">
                গ্রুপ-বি (৬,৫০,০০০/-) - স্ট্যান্ডার্ড
              </option>


              <option value="গ্রুপ-সি (৫,৮৫,০০০/-)">
                গ্রুপ-সি (৫,৮৫,০০০/-) - ইকোনমি
              </option>
              <option value="গ্রুপ-ডি (৫,১৫,০০০/-)">
                গ্রুপ-ডি (৫,১৫,০০০/-) - ইকোনমি
              </option>


              
            </select>
          </div>

          {!auth?.user && (
            <>
              <div className="floating-group">
                <input
                  type="text"
                  id="name"
                  className="floating-input"
                  placeholder=" "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <label htmlFor="name" className="floating-label">
                  আপনার পূর্ণ নাম (NID অনুযায়ী)
                </label>
              </div>

              <div className="floating-group">
                <input
                  type="text"
                  id="identifier"
                  className="floating-input"
                  placeholder=" "
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
                <label htmlFor="identifier" className="floating-label">
                  ফোন নম্বর অথবা ইমেইল
                </label>
              </div>
            </>
          )}

          <div className="floating-group">
            <input
              type="number"
              id="travelersCount"
              className="floating-input"
              placeholder=" "
              min="1"
              max="10"
              value={travelersCount}
              onChange={(e) => setTravelersCount(e.target.value)}
              required
            />
            <label htmlFor="travelersCount" className="floating-label">
              যাত্রীর সংখ্যা
            </label>
          </div>

          <div className="floating-group">
            <input
              type="text"
              id="address"
              className="floating-input"
              placeholder=" "
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <label htmlFor="address" className="floating-label">
              বর্তমান ঠিকানা (বাসা, এলাকা, জেলা)
            </label>
          </div>

          <button
            type="submit"
            className="submit-donate-btn"
            disabled={loading}
          >
            {loading ? "প্রসেসিং..." : "প্রি-বুকিং নিশ্চিত করুন"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuickBookingModal;
