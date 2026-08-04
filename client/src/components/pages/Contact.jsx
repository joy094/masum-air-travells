import React, { useState } from "react";
import "./Contact.css";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // TODO: এখানে আপনার প্রি-বুকিং বা কন্টাক্ট ব্যাকএন্ড API কানেক্ট করবেন
      // যেমন: const response = await axios.post('YOUR_API_ENDPOINT', formData);

      // ডেমো সাকসেস রেসপন্স
      setTimeout(() => {
        toast.success(
          "আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে! খুব শীঘ্রই আমরা যোগাযোগ করব।",
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      toast.error("দুঃখিত, মেসেজ পাঠানো যায়নি। আবার চেষ্টা করুন।");
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-header animate-fade-up">
          <span className="contact-badge">যোগাযোগ করুন</span>
          <h1>আমাদের সাথে যোগাযোগ করুন</h1>
          <p>
            হজ্জ ও উমরাহ প্যাকেজ বা যেকোনো তথ্যের জন্য আমাদের অফিস বা নম্বরে
            যোগাযোগ করতে পারেন।
          </p>
        </div>

        <div className="contact-wrapper">
          {/* কন্টাক্ট ইনফো কার্ডস */}
          <div className="contact-info animate-fade-right">
            <div className="info-card">
              <div className="info-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <h4>অফিসের ঠিকানা</h4>
                <p>
                  ০১ দক্ষিণ বাসাবো,  এমবিট মাকসুদা ভিলা (তৃতীয় তলা) সবুজবাগ, ঢাকা-১২১৪, ঢাকা
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <i className="fa-solid fa-phone-volume"></i>
              </div>
              <div>
                <h4>মোবাইল নম্বর</h4>
                <p>+88 01304346947, +88 01913-376233</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <i className="fa-solid fa-envelope-open-text"></i>
              </div>
              <div>
                <h4>ইমেইল ঠিকানা</h4>
                <a href="mailto:masumairtravels@yahoo.com">
                  masumairtravels@yahoo.com
                </a>
              </div>
            </div>

            <div className="social-links">
              <a href="https://www.facebook.com/share/1FEUkFffb4/" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a
                href="https://wa.me/8801304346947?text=Assalamu%20Alaikum%2C%20I%20want%20to%20know%20about%20your%20Hajj%20%26%20Umrah%20packages.%20Please%20share%20details."
                aria-label="WhatsApp"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#" aria-label="YouTube">
                <i className="fa-brands fa-youtube"></i>
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>

          {/* কন্টাক্ট ফর্ম */}
          <div className="contact-form-section animate-fade-left">
            <form onSubmit={handleSubmit} className="contact-form">
              <h3>আপনার বার্তা পাঠান</h3>

              <div className="input-row">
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
                </div>
                <div className="input-group">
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
              </div>

              <div className="input-row">
                <div className="input-group">
                  <input
                    type="tel"
                    placeholder="মোবাইল নম্বর"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="বিষয় (যেমন: হজ্জ প্যাকেজ)"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <textarea
                  placeholder="আপনার বার্তা বা জিজ্ঞাসা লিখুন..."
                  rows="5"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? "পাঠানো হচ্ছে..." : "মেসেজ পাঠান"}{" "}
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
