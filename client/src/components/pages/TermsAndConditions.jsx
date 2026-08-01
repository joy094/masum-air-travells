import React from "react";
import "./TermsAndConditions.css";

const Terms = () => {
  // ব্যাংক অ্যাকাউন্টগুলোর ডাটা
  const bankAccounts = [
    {
      id: 1,
      bankName: "জনতা ব্যাংক লিঃ",
      accountName: "মাসুম এয়ার ট্রাভেলস্",
      accountNo: "SND-০১৩০২৫০৯৯৩৮১৮",
      routingNo: "১৩৫২৭৩৭৬৪",
      branch: "খিলগাঁও রোড শাখা, ঢাকা",
    },
    {
      id: 2,
      bankName: "আল আরাফাহ ইসলামী ব্যাংক লিঃ",
      accountName: "মাসুম এয়ার ট্রাভেলস্",
      accountNo: "SND-০৩০১২২২০০০১৩৫৭",
      routingNo: "০১৫২৭৮৬০১",
      branch: "নন্দীপাড়া শাখা, ঢাকা",
    },
    {
      id: 3,
      bankName: "ইসলামী ব্যাংক বাংলাদেশ লিঃ",
      accountName: "মাসুম এয়ার ট্রাভেলস্",
      accountNo: "চলতি হিসাব নং-২০৫০৪৩২০১০০০০০৫৩৪",
      routingNo: "১২৫২৭০৩৬৩",
      branch: "বাসাবো শাখা, ঢাকা",
    },
  ];

  return (
    <section className="terms-section">
      <div className="terms-container">
        {/* পেজ হেডার */}
        <div className="terms-header animate-fade-up">
          <span className="terms-badge">নিয়মাবলী ও নির্দেশিকা</span>
          <h1 className="section-title">হজ ও উমরাহ সংক্রান্ত শর্তাবলী</h1>
          <p className="section-subtitle">
            আমাদের এই প্যাকেজ হাজী সাহেবের সঙ্গে এজেন্সির চুক্তিপত্র হিসেবে
            বিবেচিত হবে। সুতরাং প্যাকেজ ভালোভাবে পড়ে-বুঝে বুকিং দেওয়ার জন্য
            অনুরোধ করা হলো।
          </p>
        </div>

        {/* ১. সাধারণ শর্তাবলী */}
        <div className="terms-card animate-fade-up delay-1">
          <div className="card-header-icon">
            <i className="fa-solid fa-file-contract"></i>
            <h2>সাধারণ শর্তাবলী</h2>
          </div>
          <ul className="terms-list">
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                ঘোষিত প্যাকেজে বাংলাদেশ সরকার ও সৌদি সরকার কর্তৃক যে কোন
                অতিরিক্ত চার্জ আরোপিত হলে তা হজযাত্রীকে পরিশোধ করতে হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                নিবন্ধন হওয়ার পর যদি কোন হজ যাত্রী হজে যেতে না পারেন/আগ্রহী না
                হন সে ক্ষেত্রে বিমান ভাড়া এবং খাবারের টাকা ছাড়া প্যাকেজের
                সমুদয় অর্থ সরকারের নীতিমালা অনুযায়ী অফেরতযোগ্য বলে বিবেচিত
                হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                মিনা থেকে মক্কায় হজের তাওয়াফ ও সাঈ করার জন্য সার্ভিস কোম্পানির
                কোন বাসের ব্যবস্থা না থাকায় হজযাত্রীদের এজেন্সির ব্যবস্থাপনায়
                নিজ খরচে আসা-যাওয়া করতে হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                মিনা আরাফা মুজদালিফার সেবা ব্যবস্থাপনা সৌদি সরকার কর্তৃক
                নিয়ন্ত্রণাধীন। প্যাকেজের হজযাত্রীগণ মিনার তাবু সেবা জোন-৫
                ক্যাটাগরী “সি” অনুসারে প্রাপ্ত হবেন।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                আরাফা থেকে মুজদালিফায় পায়ে হেঁটে যাওয়া উত্তম। সরকারকর্তৃক
                বরাদ্দকৃত বাস সময় স্বল্পতার কারণে অনেক সময় আসতে দেরি করে।
                বিধায় যারা বাসে যাবেন তাদেরকে ধৈর্য ধরে বসে থাকতে হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                বর্তমানে অনলাইন সিস্টেমে হোটেল বুকিং বাধ্যতামূলকতার কারণে মদিনার
                অবস্থান কাল অনলাইন সিস্টেম কর্তৃক গ্রহণ করার উপরে (৭ থেকে ১০দিন
                যাতায়াতসহ) মদিনায় অবস্থান বিবেচিত হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                মক্কা থেকে মদিনা শরীফ, জেদ্দায় যাতায়াত পথে ও জেদ্দা বিমান
                বন্দর এবং ঢাকার হজ ক্যাম্পে অবস্থানকালে হজযাত্রীগণ নিজ খরচে ও
                নিজ দায়িত্বে খাবার খাবেন।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                বর্তমানে হাজীদের খাবার সরবরাহের দায়িত্ব সৌদি সরকার কর্তৃক
                নির্ধারিত ক্যাটারিং কোম্পানির। এভিষয়ে কোন অভিযোগ এজেন্সিকে
                দেওয়ার সুযোগ নেই।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                প্যাকেজের মেয়াদ-কাল-২০/২২ দিন করতে চাইলে প্যাকেজ মূল্যের
                অতিরিক্ত আনুমানিক ৭০ (সত্তর হাজার) টাকা প্রদান করতে হবে।
                (জেদ্দা-ঢাকা নতুন টিকিট ইস্যু বাবদ)।
              </span>
            </li>
          </ul>
        </div>

        {/* ২. হজ্জ যাত্রীর নিবন্ধনের নিয়মাবলী */}
        <div className="terms-card animate-fade-up delay-2">
          <div className="card-header-icon">
            <i className="fa-solid fa-user-check"></i>
            <h2>হজ যাত্রীর নিবন্ধনের নিয়মাবলী</h2>
          </div>
          <ul className="terms-list">
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                <strong>
                  ২০২৭ সালের হজের নিবন্ধন ২৪ সেপ্টেম্বর ২০২৬ তারিখে শেষ হবে।
                </strong>{" "}
                প্রাক-নিবন্ধনের সময় জন্ম নিবন্ধন/জাতীয় পরিচয়পত্র/পাসপোর্ট,
                নিজস্ব মোবাইল নম্বর, পাসপোর্ট সাইজ ছবি দিতে হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                প্রাক-নিবন্ধন ব্যতীত কোন হজযাত্রী সরাসরি নিবন্ধন করতে পারবেন না।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                ই-হজ সিস্টেমে প্যাকেজ নির্বাচন করে ৩,৫০,০০০ হাজার টাকা জমা দিয়ে
                হজের প্রাথমিক নিবন্ধন অথবা প্যাকেজের সমুদয় অর্থ জমা দিয়ে
                চূড়ান্ত নিবন্ধন করা যাবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                হজে গমনের জন্য পাসপোর্টের মেয়াদ ৩১ ডিসেম্বর ২০২৭ পর্যন্ত থাকতে
                হবে।
              </span>
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i>
              <span>
                প্রাথমিক নিবন্ধিত হজযাত্রীকে ১০ ডিসেম্বর ২০২৬ তারিখের মধ্যে
                প্যাকেজের অবশিষ্ট অর্থ জমা দিয়ে চূড়ান্ত নিবন্ধন করতে হবে।
                অন্যথায় হজযাত্রীর প্রাথমিক নিবন্ধন বাতিল হবে। সে ক্ষেত্রে তিনি
                তে যেতে পারবেন না।
              </span>
            </li>
          </ul>
        </div>

        {/* ৩. গাইড, মিনা, পরিবহন ও অন্যান্য সুবিধাদি */}
        <div className="terms-grid-2">
          <div className="terms-card animate-fade-up delay-3">
            <div className="card-header-icon">
              <i className="fa-solid fa-people-carry-box"></i>
              <h2>গাইড ও অন্যান্য সেবা</h2>
            </div>
            <ul className="terms-list">
              <li>
                <i className="fa-solid fa-angles-right"></i>
                <span>
                  <strong>গাইড:</strong> প্যাকেজে এজেন্সি প্রতি ৪৫ জন হজযাত্রীর
                  জন্য একজন গাইড নিযুক্ত করবেন। গাইড হজযাত্রীর পক্ষে বাংলাদেশ ও
                  সৌদিআরবে প্রশাসনিক কার্যাদির সমন্বয় এবং হজযাত্রীদের হজের
                  আহকাম ও আরকান পালনে সহায়তা করবেন। এছাড়া তিনি হজযাত্রীদের
                  ধর্মীয় বিষয়ে পরামর্শ প্রদান করবেন। গাইডগণ হজযাত্রীদের
                  ব্যক্তিগত সহকারী বা হজ্জকর্মী নয় এবং কোন গাইড কোন হজযাত্রীর
                  ব্যক্তিগত কাজে সংশিষ্ট হবেন না।
                </span>
              </li>
              <li>
                <i className="fa-solid fa-angles-right"></i>
                <span>
                  <strong>মিনা:</strong> মিনায় শীতাতপ নিয়ন্ত্রিত তাঁবুতে
                  মেট্রস, বালিশ, চাদরের ব্যবস্থা করা হবে। এজেন্সীর খরচে সৌদি
                  সার্ভিস কোম্পানি ব্যবস্থাপনায় তিন বেলা খাবার পরিবেশন করা হবে।
                </span>
              </li>
              <li>
                <i className="fa-solid fa-angles-right"></i>
                <span>
                  <strong>পরিবহন:</strong> সৌদিয়া/বিমান/ফ্লাইনাস (সিট প্রাপ্তি
                  সাপেক্ষে এজেন্সির সুবিধা অনুযায়ী)। সরকারি নিয়ম মোতাবেক হজ
                  যাত্রীর এয়ারলাইন্স পছন্দ করার সুযোগ নেই।
                </span>
              </li>
              <li>
                <i className="fa-solid fa-angles-right"></i>
                <span>
                  <strong>জিয়ারত:</strong> মক্কা-মদিনায় দর্শনীয় স্থান সমূহ
                  জিয়ারতের সু-ব্যবস্থা।
                </span>
              </li>
              <li>
                <i className="fa-solid fa-angles-right"></i>
                <span>
                  <strong>মিনা, আরাফা, মুজদালিফা:</strong> হজের মূল আনুষ্ঠানিকতা
                  অর্থাৎ মক্কা থেকে মিনা-আরাফা-মুজদালিফা-মিনা-মক্কা ইত্যাদি সকল
                  যানবাহন নিশ্চিত করা এবং মিনা ও আরাফায় তাবু, খাবারসহ আনুষঙ্গিক
                  সকল সুবিধা নিশ্চিত করার দায়িত্ব সৌদি সরকার নিয়োজিত সার্ভিস
                  কোম্পানির। হজ এজেন্সি সার্ভিস কোম্পানির সহিত সমন্বয় করে
                  হজযাত্রীদের এই সেবা নিশ্চিত করতে কাজ করবে।
                </span>
              </li>
            </ul>
          </div>

          {/* ৪. টাকা জমা দেওয়ার নিয়মাবলী ও ব্যাংক অ্যাকাউন্ট */}
          <div className="terms-card animate-fade-up delay-3">
            <div className="card-header-icon">
              <i className="fa-solid fa-building-columns"></i>
              <h2>টাকা জমা দেওয়ার নিয়মাবলী</h2>
            </div>
            <div className="bank-notice">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <p>
                সরকারি সিদ্ধান্ত অনুযায়ী হজের টাকা শুধুমাত্র এজেন্সির নির্ধারিত
                ব্যাংকে এলজিইডিতে এক বা একাধিক কিস্তিতে জমা দিতে হবে। এজেন্সির
                এলজিইডিতে ব্যতীত অন্য দ্বারা জমা দিলে তার জন্য এজেন্সি দায়ী
                থাকবে না এবং উক্ত বিলে অবশ্যই এজেন্সির মনি রিসিপ্রিট নিতে হবে।
              </p>
            </div>

            <h3 className="bank-section-title">
              এজেন্সির অনুমোদিত ব্যাংক হিসাবসমূহ:
            </h3>
            <div className="bank-grid">
              {bankAccounts.map((bank) => (
                <div className="bank-card" key={bank.id}>
                  <h4>{bank.bankName}</h4>
                  <p>
                    <strong>حساب নাম:</strong> {bank.accountName}
                  </p>
                  <p>
                    <strong>হিসাব নং:</strong> {bank.accountNo}
                  </p>
                  <p>
                    <strong>রাউটিং নং:</strong> {bank.routingNo}
                  </p>
                  <span className="bank-branch">{bank.branch}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Terms;
