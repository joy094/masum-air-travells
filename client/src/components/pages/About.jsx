import React from "react";
import "./About.css";

const About = () => {
  // বছরভিত্তিক হজ্জযাত্রীর ডাটা (ক্লায়েন্টের দেওয়া)
  const yearlyData = [
    { id: 1, year: "২০১৩", count: "১০৫ জন" },
    { id: 2, year: "২০১৪", count: "১৫৭ জন" },
    { id: 3, year: "২০১৫", count: "১৬৩ জন" },
    { id: 4, year: "২০১৬", count: "২৫০ জন" },
    { id: 5, year: "২০১৭", count: "৪৩০ জন" },
    { id: 6, year: "২০১৮", count: "২৬৩ জন" },
    { id: 7, year: "২০১৯", count: "৪২১ জন" },
    { id: 8, year: "২০২০", count: "স্থগিত (কোভিড-১৯)" },
    { id: 9, year: "২০২১", count: "সীমিত/স্থগিত (কোভিড-১৯)" },
    { id: 10, year: "২০২২", count: "২৫৮ জন" },
    { id: 11, year: "২০২৩", count: "২৯৯ জন" },
    { id: 12, year: "২০২৪", count: "১৫৮ জন" },
    { id: 13, year: "২০২৫", count: "২২২ জন" },
    { id: 14, year: "২০২৬", count: "৩০২ জন" },
  ];

  // টিম মেম্বারদের ডাটা (পদবি ও ছবি অপরিবর্তিত রেখে ফোন ও WhatsApp যুক্ত করা হয়েছে)
  const teamMembers = [
    {
      id: 1,
      name: "HAFEZ MAWLANA MD. MASUM BILLAH",
      designation: "PROPRIETOR",
      image: "/mashum.jpeg",
      phone: "01711189362",
    },
    {
      id: 2,
      name: "MD. MANSUR BILLAH ",
      designation: "ASSISTANT DIRECTOR",
      image: "/mansur.png",
      phone: "01304346947",
    },
    {
      id: 3,
      name: "MAWLANA MD. SHARIFUL ISLAM",
      designation: "MANAGER",
      image: "/shariful.jpeg",
      phone: "01866294888",
    },
    {
      id: 4,
      name: "MD. ENAMUL KARIM (BBA-INC)",
      designation: "ACCOUNTANT",
      image: "/enamul.jpeg",
      phone: "01300411332",
    },
  ];

  return (
    <section className="about-section">
      {/* ----------------- মূল About কন্টেন্ট ----------------- */}
      <div className="about-container">
        {/* Left Side - Image/Visual */}
        <div className="about-image-wrapper animate-fade-right">
          <div className="image-decoration"></div>
          <img
            src="/kaba.jpg"
            alt="Hajj Journey"
            className="about-main-image"
          />
          <div className="experience-badge animate-scale-in delay-2">
            <span className="years">২৪+</span>
            <span className="text">
              বছরের
              <br />
              অভিজ্ঞতা
            </span>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="about-content animate-fade-left delay-1">
          <div className="section-subtitle">আমাদের সম্পর্কে</div>
          <h2 className="section-title">
            সম্মানিত হজ্জ গমনেচ্ছুক মহোদয়গণ, <br />
            <span>আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ!</span>
          </h2>

          <p className="about-text">
            <strong>মাছুম এয়ার ট্রাভেলস্</strong> দীর্ঘ দুই দশকেরও বেশি সময়
            ধরে বাংলাদেশি হজ্জ যাত্রীদের সেবায় নিয়োজিত একটি বিশ্বস্ত
            প্রতিষ্ঠান। আমাদের পথচলার শুরু ২০০২ সালে। পরবর্তীতে ২০১৩ সালে সরকারি
            হজ্জ্জ লাইসেন্স (নং–১০১২) অর্জনের মাধ্যমে নিজস্ব লাইসেন্সে
            আনুষ্ঠানিকভাবে কার্যক্রম পরিচালনা শুরু করি।
          </p>

          <p className="about-text">
            দীর্ঘ এই পথচলায় আমাদের মূল লক্ষ্য একটাই—হজ্জ্জ যাত্রীদের জন্য
            নির্ভরযোগ্য, স্বচ্ছ ও দায়িত্বশীল সেবা নিশ্চিত করা। নিবন্ধন, ভিসা
            প্রসেসিং, প্রশিক্ষণ, আবাসন, পরিবহন এবং হজ্জের সার্বিক ব্যবস্থাপনায়
            আমরা আন্তরিকতার সঙ্গে কাজ করে আসছি।
          </p>

          <div className="achievements-grid">
            <div className="achievement-item">
              <i className="fa-solid fa-certificate"></i>
              <span>হজ্জ্জ লাইসেন্স নং-১০১২</span>
            </div>
            <div className="achievement-item">
              <i className="fa-solid fa-plane-circle-check"></i>
              <span>Biman Approved</span>
            </div>
            <div className="achievement-item">
              <i className="fa-solid fa-handshake"></i>
              <span>IATA, HAAB & ATAB Member</span>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------- ক্লায়েন্টের ডাটা: পরিসংখ্যান ও এক নজরে ----------------- */}
      <div className="about-stats-container animate-fade-up delay-2">
        <div className="stats-left">
          <h3>বছরভিত্তিক হজ্জ্জ যাত্রীর সংখ্যা (নিজস্ব লাইসেন্সে)</h3>
          <p>
            ২০১৩ সাল থেকে ২০২৬ সাল পর্যন্ত সফলভাবে <strong>৩,০২৮ জন</strong>{" "}
            হজ্জ যাত্রীকে পবিত্র হজ্জ পালনের সুযোগ করে দিতে পেরেছি
            আলহামদুলিল্লাহ।
          </p>

          <div className="table-responsive">
            <table className="hajj-table">
              <thead>
                <tr>
                  <th>সাল</th>
                  <th>হজ্জ যাত্রীর সংখ্যা</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((data) => (
                  <tr key={data.id}>
                    <td>{data.year}</td>
                    <td>{data.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="stats-right">
          <div className="at-a-glance-box">
            <h3>আমাদের পরিচয় এক নজরে</h3>
            <ul>
              <li>
                <i className="fa-solid fa-check-circle"></i> ২০০২ সাল থেকে
                হজ্জসেবায় অভিজ্ঞতা
              </li>
              <li>
                <i className="fa-solid fa-check-circle"></i> ২০১৩ সাল থেকে
                নিজস্ব সরকারি হজ্জ লাইসেন্সে কার্যক্রম
              </li>
              <li>
                <i className="fa-solid fa-check-circle"></i> সরকারি হজ্জ
                লাইসেন্স নং: ১০১২
              </li>
              <li>
                <i className="fa-solid fa-check-circle"></i> নিজস্ব লাইসেন্সে
                সফল হজ্জ যাত্রী: ৩,০২৮ জন
              </li>
              <li>
                <i className="fa-solid fa-check-circle"></i> অভিজ্ঞতা: ২৪ বছরেরও
                বেশি
              </li>
            </ul>
          </div>
          <div className="promise-box">
            <i className="fa-solid fa-quote-left"></i>
            <p>
              আপনাদের আস্থা ও দোয়াই আমাদের এগিয়ে চলার শক্তি। ভবিষ্যতেও একই
              সততা, স্বচ্ছতা ও দায়িত্বশীলতার সঙ্গে আপনাদের পবিত্র হজ্জ যাত্রার
              বিশ্বস্ত সঙ্গী হয়ে থাকতে আমরা প্রতিশ্রুতিবদ্ধ।
            </p>
          </div>
        </div>
      </div>

      {/* ----------------- আমাদের সনদপত্র (নতুন সেকশন) ----------------- */}
      <div className="certificate-section animate-fade-up delay-3">
        <div className="team-header">
          <h2 className="section-title text-center">
            আমাদের <span>সনদপত্র ও স্বীকৃতি</span>
          </h2>
          <p className="about-text text-center">
            সরকারি অনুমোদন এবং বিভিন্ন আন্তর্জাতিক সংস্থার স্বীকৃতি আমাদের সেবার
            মানকে নিশ্চিত করে।
          </p>
        </div>
        <div className="certificate-grid">
          <div className="certificate-card">
            <img src="doc/hajj_certificate.jpeg" alt="Hajj License" />
            <h4>সরকারি হজ্জ লাইসেন্স (১০১২)</h4>
          </div>
          <div className="certificate-card">
            <img src="doc/haab_certificate.jpeg" alt="HAAB Certificate" />
            <h4>HAAB মেম্বারশিপ সনদ</h4>
          </div>
          <div className="certificate-card">
            <img src="doc/atab_certificate.jpeg" alt="ATAB Certificate" />
            <h4>ATAB মেম্বারশিপ সনদ</h4>
          </div>
          <div className="certificate-card">
            <img src="doc/e-trade.jpeg" alt="E-Trade License" />
            <h4>ট্রেড লাইসেন্স</h4>
          </div>
          <div className="certificate-card">
            <img
              src="doc/travel-registetion.jpeg"
              alt="Travel Agency Registration Certificate"
            />
            <h4>ট্রাভেল এজেন্সি রেজিস্ট্রেশন সার্টিফিকেট</h4>
          </div>
        </div>
      </div>

      {/* ----------------- টিম সেকশন ----------------- */}
      <div className="team-section animate-fade-up delay-4">
        <div className="team-header">
          <h2 className="section-title text-center">
            আমাদের <span>ম্যানেজমেন্ট বোর্ড</span>
          </h2>
          <p className="about-text text-center">
            যাদের অক্লান্ত পরিশ্রমে আপনাদের হজ্জ সফর হয় সুন্দর, নিরাপদ ও
            সাবলীল।
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div className="team-card" key={member.id}>
              <div className="team-image-box">
                <img src={member.image} alt={member.name} />
                <div className="team-social-overlay">
                  <a
                    href={`https://wa.me/88${member.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} WhatsApp`}
                    title={`WhatsApp: +88${member.phone}`}
                  >
                    <i className="fa-brands fa-whatsapp"></i>
                  </a>
                  <a
                    href={`tel:+88${member.phone}`}
                    aria-label={`${member.name} Call`}
                    title={`Call: +88${member.phone}`}
                  >
                    <i className="fa-solid fa-phone"></i>
                  </a>
                </div>
              </div>
              <div className="team-info">
                <h4 className="team-name">{member.name}</h4>
                <p className="team-designation">{member.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
