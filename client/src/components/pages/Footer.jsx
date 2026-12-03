import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="footer-section">
    <div className="footer-grid">
      {/* 1st Column: About Agency & Socials */}
      <div className="footer-col">
        <h4>মাছুম এয়ার ট্রাভেলস্</h4>
        <p>
          দীর্ঘ ২৪ বছরের অভিজ্ঞতা ও বিশ্বস্ততার সাথে আল্লাহর মেহমানদের সেবায়
          নিয়োজিত একটি স্বনামধন্য হজ্জ ও উমরাহ এজেন্সি। (হজ্জ লাইসেন্স নং-১০১২)
        </p>
        <div className="social-icons">
          <a
            href="https://www.facebook.com/share/1FEUkFffb4/"
            aria-label="Facebook"
          >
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

      {/* 2nd Column: Quick Links */}
      <div className="footer-col">
        <h4>প্রয়োজনীয় লিংক</h4>
        <ul>
          <li>
            <Link to="/packages" className="footer-link">
              প্যাকেজসমূহ
            </Link>
          </li>
          <li>
            <Link to="/itinerary" className="footer-link">
              হজ্জের আমলসমূহ
            </Link>
          </li>
          <li>
            <Link to="/terms-and-conditions" className="footer-link">
              নিয়মাবলী ও শর্তাবলী
            </Link>
          </li>
          <li>
            <Link to="/gallery" className="footer-link">
              ফটো গ্যালারি
            </Link>
          </li>
          <li>
            <Link to="/about" className="footer-link">
              আমাদের সম্পর্কে
            </Link>
          </li>
        </ul>
      </div>

      {/* 3rd Column: Contact Info */}
      <div className="footer-col">
        <h4>যোগাযোগ</h4>
        <ul className="contact-list">
          <li>
            <i className="fa-solid fa-location-dot" />
            <span>
              ০১ দক্ষিণ বাসাবো, এমবিট মাকসুদা ভিলা (তৃতীয় তলা) সবুজবাগ,
              ঢাকা-১২১৪, ঢাকা
            </span>
          </li>
          <li>
            <i className="fa-solid fa-phone" />
            <span>
              +8801304346947 <br /> +88 01913376233
            </span>
          </li>
          <li>
            <i className="fa-solid fa-envelope" />
            <a
              href="mailto:info.masumairtravels@gmail.com"
              className="footer-link"
            >
              info.masumairtravels@gmail.com
            </a>
          </li>
        </ul>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="footer-bottom">
      © ২০২৬ মাছুম এয়ার ট্রাভেলস্ | সর্বস্বত্ব সংরক্ষিত।
    </div>
  </footer>
);

export default Footer;
