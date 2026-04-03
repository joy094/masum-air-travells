//src/components/pages/Footer.jsx

import "./Footer.css";

const Footer = () => (
  <footer>
    <div className="footer-grid">
      <div className="footer-col">
        <h4>দান সিন্ধু</h4>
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
      <div className="footer-col">
        <h4>যোগাযোগ</h4>
        <ul className="contact-list">
          <li>
            <i className="fa-solid fa-location-dot" /> ঢাকা, বাংলাদেশ
          </li>
          <li>
            <i className="fa-solid fa-phone" /> +৮৮০ ১২৩৪ ৫৬৭৮৯০
          </li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">© ২০২৪ দান সিন্ধু | মানবতার কল্যাণে।</div>
  </footer>
);

export default Footer;
