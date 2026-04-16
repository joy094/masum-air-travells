//src/components/pages/Footer.jsx

import "./Footer.css";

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
      <div className="footer-col">
        <h4>লিংকসমূহ</h4>
        <ul>
          <li>আমাদের লক্ষ্য</li>
          <li>কার্যক্রম</li>
          <li>ব্লগ পোস্ট</li>
          <li>গ্যালারি</li>
        </ul>
      </div>
      {/* <div className="footer-col">
        <h4>যোগাযোগ</h4>
        <ul className="contact-list">
          <li>
            <i className="fa-solid fa-location-dot" /> ঢাকা, বাংলাদেশ
          </li>
          <li>
            <i className="fa-solid fa-phone" /> +৮৮০ ১২৩৪ ৫৬৭৮৯০
          </li>
        </ul>
      </div> */}

      <div class="social-icons">
        <a href="#">
          <i className="fa-brands fa-facebook-f"></i>
        </a>
        <a href="#">
          <i className="fa-brands fa-youtube"></i>
        </a>
<a href="#">
          <i className="fa-brands fa-whatsapp"></i>
        </a>
        <a href="#">
          <i className="fa-brands fa-twitter"></i>
        </a>
        <a href="#">
          <i className="fa-brands fa-linkedin"></i>
        </a>
      </div>
    </div>
    <div className="footer-bottom">
      © ২০২৬ সাবিল ফাউন্ডেশন| মানবতার কল্যাণে।
    </div>
  </footer>
);

export default Footer;
