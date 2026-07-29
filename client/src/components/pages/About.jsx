import React from "react";
import "./About.css";

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "HAFEZ MAWLANA MD. MASUM BILLAH",
      designation: "PROPRIETOR",
      image: "/img/mashum.jpeg",
    },
    {
      id: 2,
      name: "MAWLANA MD. SHARIFUL ISLAM",
      designation: "MANAGER",
      image: "/img/shariful.jpeg",
    },
    {
      id: 3,
      name: "MD. ENAMUL KARIM (BBA-INC)",
      designation: "ACCOUNTANT",
      image: "/img/enamul.jpeg",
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
            src="https://images.unsplash.com/photo-1565552643983-c2114704fb36?q=80&w=1974&auto=format&fit=crop"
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
            সম্মানিত হজ্জ গমনেচ্ছুক মহোদয়গণ, <br />
            <span>আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ!</span>
          </h2>

          <p className="about-text">
            <strong>মাছুম এয়ার ট্রাভেলস্</strong> দীর্ঘ ২৪ বছরের অধিক কাল থেকে
            হজ্জযাত্রীগণের খেদমতে নিবেদিত একটি স্বনামধন্য প্রতিষ্ঠান। আল্লাহর
            মেহমানগণকে উন্নত সেবা প্রদানের মাধ্যমে নির্বিঘ্নে ইবাদতের সুযোগ দান
            করাই আমাদের মূল লক্ষ্য।
          </p>

          <p className="about-text">
            দীর্ঘ অভিজ্ঞতার আলোকে হাজী সাহেবদের সুবিধার্থে হজ্জের যাবতীয় আরকান,
            আহকাম সুন্নাহ ও সঠিক নিয়মে আদায়ের জন্য আমরা বিশেষ প্যাকেজ
            প্রোগ্রামের আয়োজন করেছি। অবৈধ এজেন্ট ও প্রতারকদের হাত থেকে বাঁচতে
            শুধুমাত্র আমাদের মতো বৈধ এবং লাইসেন্সধারী এজেন্সির মাধ্যমেই হজ্জে
            যাওয়ার জন্য বিশেষভাবে অনুরোধ করছি।
          </p>

          <div className="achievements-grid">
            <div className="achievement-item">
              <i className="fa-solid fa-certificate"></i>
              <span>হজ্জ লাইসেন্স নং-১০১২</span>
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

      {/* ----------------- টিম সেকশন ----------------- */}
      <div className="team-section animate-fade-up delay-3">
        <div className="team-header">
          <h2 className="section-title text-center">
            আমাদের <span>ব্যবস্থাপনা পর্ষদ</span>
          </h2>
          <p className="about-text text-center">
            যাদের অক্লান্ত পরিশ্রমে আপনাদের হজ্জ সফর হয় সুন্দর, নিরাপদ ও সাবলীল।
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div className="team-card" key={member.id}>
              <div className="team-image-box">
                <img src={member.image} alt={member.name} />
                <div className="team-social-overlay">
                  <a href="#">
                    <i className="fa-brands fa-whatsapp"></i>
                  </a>
                  <a href="#">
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
