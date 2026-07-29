import React from 'react';
import './Itinerary.css';

const Itinerary = () => {
  // আপনার ছবি থেকে এক্সট্র্যাক্ট করা হজ্জের আমলসমূহের ডাটা
  const itineraryData = [
    {
      id: 1,
      day: 'হজ্জের ১ম দিন',
      date: '৮ জিলহজ্জ',
      title: 'মিনায় অবস্থান ও ইবাদত',
      description: '৮ জিলহজ্জ সকালে ইহরাম অবস্থায় মিনায় রওয়ানা হওয়া। মিনায় ৫ ওয়াক্ত সালাত আদায় করা (যোহর, আসর ও এশা কসর করে পড়া) অত:পর মিনায় রাত্রিযাপন করা।',
      icon: 'fa-solid fa-kaaba',
      highlight: false
    },
    {
      id: 2,
      day: 'হজ্জের ২য় দিন',
      date: '৯ জিলহজ্জ',
      title: 'আরাফাতের ময়দান ও মুজদালিফা',
      description: 'ফজরের সালাত পড়ে সূর্যোদয়ের পরে আরাফাতের ময়দানে রওয়ানা হওয়া। আরাফাতে সূর্যাস্ত পর্যন্ত অবস্থান করা হজ্জের গুরুত্বপূর্ণ ফরজ। মোগরেব ও এশার সালাত মুজদালিফায় আদায় করে রাত্রিযাপন করা।',
      icon: 'fa-solid fa-mountain-sun',
      highlight: true // এটি মূল দিন হওয়ায় একটু স্পেশাল হাইলাইট করা হয়েছে
    },
    {
      id: 3,
      day: 'হজ্জের ৩য় দিন',
      date: '১০ জিলহজ্জ',
      title: 'কঙ্কর নিক্ষেপ, কোরবানি ও তাওয়াফ',
      description: 'মুজদালিফায় ফজরের নামাজ আদায় করে মিনার উদ্দেশ্যে রওয়ানা হওয়া। মিনায় পৌঁছে একমাত্র বড় জামারাতে ৭টি কঙ্কর নিক্ষেপ করা, তারপর কোরবানি করা, মাথা মুন্ডানো এবং তাওয়াফে যিয়ারতের জন্য কাবায় যাওয়া।',
      icon: 'fa-solid fa-bullseye',
      highlight: false
    },
    {
      id: 4,
      day: 'হজ্জের ৪র্থ ও ৫ম দিন',
      date: '১১ ও ১২ জিলহজ্জ',
      title: 'জামারাত ও বিদায়',
      description: 'জামারাত সমূহে প্রতি করে মোট ২১টি কঙ্কর নিক্ষেপ করা। তবে ১৩ই জিলহজ্জ মিনায় জামারাত সমূহে ৭টি করে মোট ২১টি কঙ্কর নিক্ষেপ করে বিদায় হওয়া উত্তম।',
      icon: 'fa-solid fa-person-walking-luggage',
      highlight: false
    }
  ];

  return (
    <section className="itinerary-section">
      <div className="itinerary-container">
        {/* Header */}
        <div className="itinerary-header animate-fade-up">
          <span className="itinerary-badge">এক নজরে হজ্জের আমলসমূহ</span>
          <h2>পবিত্র হজ্জের দিনভিত্তিক ধারাবাহিক কার্যক্রম</h2>
          <p>
            হজ্জের নিয়মাবলী ও সঠিক সময়ে সঠিক আমল পালনের জন্য আমাদের রয়েছে অভিজ্ঞ মুয়াল্লিম ও সুনির্দিষ্ট গাইডলাইন।
          </p>
        </div>

        {/* Timeline Grid / List */}
        <div className="timeline-wrapper">
          {itineraryData.map((item, index) => (
            <div 
              key={item.id} 
              className={`timeline-item animate-fade-up delay-${index + 1}`}
            >
              <div className="timeline-marker">
                <div className={`marker-icon ${item.highlight ? 'highlight-icon' : ''}`}>
                  <i className={item.icon}></i>
                </div>
                <div className="marker-line"></div>
              </div>

              <div className={`timeline-content ${item.highlight ? 'highlight-card' : ''}`}>
                <div className="timeline-meta">
                  <span className="pkg-group">{item.day}</span>
                  <span className="date-tag">{item.date}</span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Note Box */}
        <div className="itinerary-footer-note animate-fade-up">
          <i className="fa-solid fa-circle-info"></i>
          <p>
            <strong>বিশেষ দ্রষ্টব্য:</strong> পবিত্র হজ্জ একটি কষ্টসাধ্য এবাদত যা আল্লাহর খাস রহমত ছাড়া কিছুতেই পালন করা সম্ভব নয়। তাই সর্ব অবস্থায় আল্লাহর ওপর ভরসা করা কর্তব্য।
          </p>
        </div>
      </div>
    </section>
  );
};

export default Itinerary;