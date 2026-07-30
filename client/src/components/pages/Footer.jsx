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
          দীর্ঘ ২৪ বছরের অভিজ্ঞতা ও বিশ্বস্ততার সাথে আল্লাহর মেহমানদের সেবায় নিয়োজিত একটি স্বনামধন্য হজ্জ ও উমরাহ এজেন্সি। (হজ লাইসেন্স নং-১০১২)
        </p>
        <div className="social-icons">
          <a href="#" aria-label="Facebook">
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="WhatsApp">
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
            <span>৫১/৯, দক্ষিন বাসাবো, এমবিট খান ভিলা (২য় তলা), রুম-১/এ, সবুজবাগ, ঢাকা-১২১৪।</span>
          </li>
          <li>
            <i className="fa-solid fa-phone" /> 
            <span>+88 01304346947, <br/> +88 01913-376233</span>
          </li>
          <li>
            <i className="fa-solid fa-envelope" /> 
            <span>masumairtravels@yahoo.com</span>
          </li>
        </ul>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="footer-bottom">
      © ২০২৬ মাছুম এয়ার ট্রাভেলস্ | সর্বস্বত্ব সংরক্ষিত।
    </div>
  </footer>
);

export default Footer;