import React, { useState } from "react";
import "./Contact.css";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // এখানে আপনি চাইলে আপনার ব্যাকএন্ডে মেসেজ পাঠানোর এপিআই কল করতে পারেন
    toast.success("আপনার মেসেজটি সফলভাবে পাঠানো হয়েছে!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>যোগাযোগ করুন</h1>
        <p>
          সাবিল ফাউন্ডেশন সম্পর্কে যেকোনো জিজ্ঞাসা বা পরামর্শের জন্য আমাদের
          লিখুন
        </p>
      </div>

      <div className="contact-wrapper">
        {/* কন্টাক্ট ইনফো কার্ডস */}
        <div className="contact-info">
          <div className="info-card">
            <i className="fa-solid fa-location-dot"></i>
            <div>
              <h4>ঠিকানা</h4>
              <p>
                হোল্ডিং নম্বর- ৮/১৬(৪র্থ তলা), লালমাটিয়া হাউজিং সোসাইটি,
                মোহাম্মদপুর, ঢাকা উত্তর সিটি কর্পোরেশন, ঢাকা- ১২০৭, বাংলাদেশ
              </p>
            </div>
          </div>

          <div className="info-card">
            <i className="fa-solid fa-phone-volume"></i>
            <div>
              <h4>ফোন</h4>
              <p>+৮৮০ ১৭১২৩৪৫৬৭৮</p>
            </div>
          </div>

          <div className="info-card">
            <i className="fa-solid fa-envelope-open-text"></i>
            <div>
              <h4>ইমেইল</h4>
              <a >info@sabeelfoundation.org</a>
            </div>
          </div>

          <div className="social-links">
            <a href="#">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-youtube"></i>
            </a>

            <a href="#">
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </div>
        </div>

        {/* কন্টাক্ট ফর্ম */}
        <div className="contact-form-section">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-group">
              <input
                type="text"
                placeholder="আপনার নাম"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="আপনার ইমেইল"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
            <input
              type="text"
              placeholder="বিষয়"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              required
            />
            <textarea
              placeholder="আপনার বার্তা..."
              rows="5"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              required
            ></textarea>
            <button type="submit" className="contact-submit-btn">
              মেসেজ পাঠান <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
