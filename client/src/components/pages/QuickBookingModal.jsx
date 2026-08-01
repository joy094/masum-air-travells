import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../context/auth";
import "./QuickBookingModal.css";

const QuickBookingModal = ({ isOpen, onClose, selectedPackage }) => {
  const [auth] = useAuth(); // Auth context

  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState(""); // ফোন বা ইমেইল
  const [packageName, setPackageName] = useState("গ্রুপ-এ (৭,৫০,০০০/-)");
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

      const bookingData = {
        "যাত্রীর নাম": auth?.user ? auth.user.name : name,
        "ফোন/ইমেইল": auth?.user
          ? auth.user.phone || auth.user.email
          : identifier,
        "প্যাকেজ নাম": packageName,
        "যাত্রীর সংখ্যা": travelersCount,
        "বর্তমান ঠিকানা": address,
      };

      const formspreeEndpoint = "https://formspree.io/f/mqerjerg";

      const response = await axios.post(formspreeEndpoint, bookingData);

      if (response.data.ok) {
        toast.success("অভিনন্দন! আপনার প্রি-বুকিং সফলভাবে সম্পন্ন হয়েছে।");

        setTravelersCount("1");
        if (!auth?.user) {
          setName("");
          setIdentifier("");
          setAddress("");
        }

        onClose();
      }
    } catch (error) {
      toast.error(
        "দুঃখিত! নেটওয়ার্ক সমস্যা বা অন্য কোনো কারণে বুকিং সম্পন্ন হয়নি।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container animate-scale-up" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <div className="modal-title-group">
            <i className="fa-solid fa-kaaba modal-brand-icon"></i>
            <div>
              <h3>
                {auth?.user
                  ? `আস-সালামু আলাইকুম, ${auth.user.name.split(" ")[0]}`
                  : "মাছুম এয়ার ট্রাভেলস্"}
              </h3>
              <p>পবিত্র হজ ও উমরাহ প্রি-বুকিং ফর্ম</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* প্যাকেজ সিলেক্ট ফিল্ড */}
          <div className="form-group">
            <label className="select-label">
              <i className="fa-solid fa-box-archive"></i> প্যাকেজ নির্বাচন করুন
            </label>
            <select
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              required
              className="modal-select"
            >
              <option value="গ্রুপ-এ (৭,৫০,০০০/-)">গ্রুপ-এ (৭,৫০,০০০/-) - প্রিমিয়াম</option>
              <option value="গ্রুপ-বি (৬,৭৫,০০০/-)">গ্রুপ-বি (৬,৭৫,০০০/-) - স্ট্যান্ডার্ড</option>
              <option value="গ্রুপ-সি (৬,০০,০০০/-)">গ্রুপ-সি (৬,০০,০০০/-) - ইকোনমি</option>
              <option value="সাধারণ প্যাকেজ (৫,১৫,০০০/-)">সাধারণ প্যাকেজ (৫,১৫,০০০/-)</option>
              <option value="উমরাহ প্যাকেজ (আলোচনা সাপেক্ষে)">উমরাহ প্যাকেজ (আলোচনা সাপেক্ষে)</option>
            </select>
          </div>

          {!auth?.user && (
            <>
              <div className="form-group">
                <label className="select-label">
                  <i className="fa-solid fa-user"></i> আপনার পূর্ণ নাম (NID অনুযায়ী)
                </label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="আপনার নাম লিখুন"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="select-label">
                  <i className="fa-solid fa-phone"></i> ফোন নম্বর অথবা ইমেইল
                </label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="মোবাইল নম্বর বা ইমেইল দিন"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label className="select-label">
              <i className="fa-solid fa-users"></i> যাত্রীর সংখ্যা
            </label>
            <input
              type="number"
              className="modal-input"
              min="1"
              max="10"
              value={travelersCount}
              onChange={(e) => setTravelersCount(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="select-label">
              <i className="fa-solid fa-location-dot"></i> বর্তমান ঠিকানা (বাসা, এলাকা, জেলা)
            </label>
            <input
              type="text"
              className="modal-input"
              placeholder="আপনার বর্তমান ঠিকানা লিখুন"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="submit-booking-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i> প্রসেসিং হচ্ছে...
              </>
            ) : (
              <>
                প্রি-বুকিং নিশ্চিত করুন <i className="fa-solid fa-arrow-right-long"></i>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};

export default QuickBookingModal;