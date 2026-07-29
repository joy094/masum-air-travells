import React from 'react';
import './TermsAndConditions.css';

const TermsAndConditions = () => {
  const termsList = [
    {
      id: 1,
      title: "প্রাক-নিবন্ধন ও ফি সংক্রান্ত",
      description: "প্রাক-নিবন্ধন হওয়ার পর যদি কোনো হজ্জযাত্রী হজ্জে যেতে না পারেন বা অনাগ্রহী হন, সে ক্ষেত্রে সরকার নির্ধারিত প্রাক-নিবন্ধন ফি এবং এজেন্সি প্রসেসিং ফি বাবদ মোট ৫,০০০/- (পাঁচ হাজার) টাকা অফেরতযোগ্য বলে বিবেচিত হবে।"
    },
    {
      id: 2,
      title: "বিমান ভাড়া ও যাতায়াত",
      description: "নিবন্ধন হওয়ার পর যদি কোনো হজ্জযাত্রী হজ্জে যেতে না পারেন বা অনাগ্রহী হন, সে ক্ষেত্রে বিমান ভাড়া এবং মিনা থেকে মক্কায় হজ্জের তাওয়াফ ও সাঈ করার জন্য মুয়াল্লিমের কোনো বাসের ব্যবস্থা না থাকায় হজ্জযাত্রীদের এজেন্সির ব্যবস্থাপনায় নিজ খরচে আসা-যওয়া করতে হবে।"
    },
    {
      id: 3,
      title: "বকেয়া পরিশোধ ও কাগজপত্র হস্তান্তর",
      description: "নির্ধারিত সময়ের মধ্যে হজ্জের সমস্ত বকেয়া টাকা পরিশোধ করলে যাত্রার ২৪ ঘণ্টা পূর্বে পাসপোর্ট, রিকনফর্মড টিকিট এবং প্রয়োজনীয় কাগজপত্র হাজীদের হাতে তুলে দেওয়া হবে ইনশাআল্লাহ।"
    },
    {
      id: 4,
      title: "পেমেন্ট নিয়মাবলী",
      description: "হজ্জযাত্রীদের প্যাকেজ মূল্যের সমুদয় অর্থ সরকার ঘোষিত নির্ধারিত তারিখের মধ্যে ধর্ম মন্ত্রণালয় কর্তৃক তালিকাভুক্ত নির্দিষ্ট ব্যাংক অ্যাকাউন্টে অবশ্যই জমা দিতে হবে।"
    },
    {
      id: 5,
      title: "অনলাইন সিস্টেম ও হোটেল বুকিং",
      description: "বর্তমান অনলাইন সিস্টেমে হোটেল বুকিং বাধ্যতামূলক হওয়ার কারণে মদিনার অবস্থানকাল অনলাইন সিস্টেম কর্তৃক গ্রহণ করার উপরে (৮/৯/১০ দিন যাতায়াতসহ) মদিনায় অবস্থান বিবেচিত হবে।"
    }
  ];

  return (
    <section className="terms-section">
      <div className="terms-container">
        {/* Header */}
        <div className="terms-header animate-fade-up">
          <span className="terms-badge">নিয়মাবলী ও শর্তাবলী</span>
          <h2>হজ্জ প্যাকেজ বুকিংয়ের শর্তাবলি</h2>
          <p>
            মাছুম এয়ার ট্রাভেলস্-এর মাধ্যমে পবিত্র হজ্জ পালনের জন্য নিচের শর্তাবলী মনোযোগ সহকারে পড়ার জন্য অনুরোধ করা হলো।
          </p>
        </div>

        {/* Terms Cards Grid */}
        <div className="terms-grid">
          {termsList.map((term, index) => (
            <div 
              key={term.id} 
              className={`term-card animate-fade-up delay-${index + 1}`}
            >
              <div className="term-number">0{term.id}</div>
              <div className="term-content">
                <h3>{term.title}</h3>
                <p>{term.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Warning Box */}
        <div className="terms-footer-box animate-fade-up">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <div>
            <h4>বিশেষ চুক্তি হিসেবে গণ্য</h4>
            <p>আমাদের এই প্যাকেজগুলি হাজী সাহেবদের সঙ্গে এজেন্সির চুক্তিপত্র হিসেবে বিবেচিত হবে। সুতরাং প্যাকেজগুলি ভালোভাবে পড়ে-বুঝে বুকিং দেওয়ার জন্য অনুরোধ করা হলো।</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;