//src/components/pages/Footer.jsx

import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer>
    <div className="footer-grid">
      <div className="footer-col">
        <h4>সাবিল ফাউন্ডেশন</h4>
        <p>
          মানবতার কল্যাণে একটি অতন্দ্র প্রহরী। আমাদের সাথে আপনার একটি ক্ষুদ্র
          অবদান অনেক বড় পরিবর্তন আনতে পারে।
        </p>
      </div>

      <div class="social-icons">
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
      <div className="footer-col">
        <h4>লিংকসমূহ</h4>
        <ul>
          <li>
            {" "}
            <Link to="/membership" className="footer-link">
              সদস্যপদ
            </Link>
          </li>
          <li>
            {" "}
            <Link to="/volunteer" className="footer-link">
              স্বেচ্ছাসেবক
            </Link>
          </li>
          <li>
            {" "}
            <Link to="/careers" className="footer-link">
              ক্যারিয়ার
            </Link>
          </li>
          <li>
            {" "}
            <Link to="/gallery" className="footer-link">
              গ্যালারি
            </Link>
          </li>

          <li>
            {" "}
            <Link to="/blog" className="footer-link">
              ব্লগ 
            </Link>
          </li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>যোগাযোগ</h4>
        <ul className="contact-list">
          <li>
            <i className="fa-solid fa-location-dot" /> হোল্ডিং নম্বর- ৮/১৬(৪র্থ
            তলা), লালমাটিয়া হাউজিং সোসাইটি, মোহাম্মদপুর, ঢাকা উত্তর সিটি
            কর্পোরেশন, ঢাকা- ১২০৭, বাংলাদেশ
          </li>
          <li>
            <i className="fa-solid fa-phone" /> +৮৮০ ১২৩৪ ৫৬৭৮৯০
          </li>
          <li>
            <i className="fa-solid fa-envelope" /> info@sabeelfoundationbd.org
          </li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      © ২০২৬ সাবিল ফাউন্ডেশন| মানবতার কল্যাণে।
    </div>
  </footer>
);

export default Footer;
