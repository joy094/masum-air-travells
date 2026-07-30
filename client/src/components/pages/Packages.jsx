import React, { useState } from 'react';
import './Packages.css';
import QuickBookingModal from './QuickBookingModal'; // আপনার মডিফাই করা মডাল ফাইলটি যেখানে আছে সেই পাথ দিন

const Packages = () => {
  // ১. মোডাল ওপেন/ক্লোজ এবং কোন প্যাকেজ সিলেক্ট হলো তা ট্র্যাক করার জন্য স্টেট
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("গ্রুপ-এ (৭,৩০,০০০/-)");

  const packagesData = [
    {
      id: 1,
      group: 'গ্রুপ-এ',
      badge: 'প্রিমিয়াম',
      packageNameValue: 'গ্রুপ-এ (৭,৩০,০০০/-)', // মডালে পাঠানোর জন্য সঠিক ভ্যালু
      price: '৭,৩০,০০০/-',
      duration: '৪০-৪৫ দিন',
      makkah: '২০০-৩০০ মিটার (হারাম শরীফ)',
      madinah: '২০০-৩০০ মিটার (মসজিদে নববী)',
      isFeatured: true,
      delay: 'delay-1'
    },
    {
      id: 2,
      group: 'গ্রুপ-বি',
      badge: 'স্ট্যান্ডার্ড',
      packageNameValue: 'গ্রুপ-বি (৬,৫০,০০০/-)',
      price: '৬,৫০,০০০/-',
      duration: '৪০-৪৫ দিন',
      makkah: '৫০০ মিটার (হারাম শরীফ)',
      madinah: '৩০০-৪০০ মিটার (মসজিদে নববী)',
      isFeatured: false,
      delay: 'delay-2'
    },
    {
      id: 3,
      group: 'গ্রুপ-সি',
      badge: 'ইকোনমি',
      packageNameValue: 'গ্রুপ-সি (৫,৮৫,০০০/-)',
      price: '৫,৮৫,০০০/-',
      duration: '৪০-৪৫ দিন',
      makkah: '৭০০ মিটার (হারাম শরীফ)',
      madinah: '৮০০ মিটার (মসজিদে নববী)',
      isFeatured: false,
      delay: 'delay-3'
    },


 {
      id: 4,
      group: 'গ্রুপ-ডি',
      badge: 'ইকোনমি',
      packageNameValue: 'গ্রুপ-ডি (৫,১৫,০০০/-)',
      price: '৫,১৫,০০০/-',
      duration: '৪০-৪৫ দিন',
      makkah: '৭০০ মিটার (হারাম শরীফ)',
      madinah: '৮০০ মিটার (মসজিদে নববী)',
      isFeatured: false,
      delay: 'delay-3'
    }

  ];

  // ২. বুকিং বাটনে ক্লিক করলে যে ফাংশনটি কল হবে
  const handleBookingClick = (pkgName) => {
    setSelectedPackage(pkgName); // ইউজারের সিলেক্ট করা প্যাকেজ সেট হবে
    setIsModalOpen(true);        // মোডাল ওপেন হবে
  };

  return (
    <section className="packages-section">
      <div className="section-header animate-fade-up">
        <h2 className="section-title">আমাদের হজ্জ প্যাকেজসমূহ (২০২৬)</h2>
        <p className="section-subtitle">আপনার বাজেট ও সুবিধা অনুযায়ী সেরা প্যাকেজটি বেছে নিন। সব প্যাকেজেই খাবার ও কোরবানি অন্তর্ভুক্ত।</p>
      </div>

      <div className="packages-grid">
        {packagesData.map((pkg) => (
          <div 
            key={pkg.id} 
            className={`package-card ${pkg.isFeatured ? 'featured-card' : ''} animate-fade-up ${pkg.delay}`}
          >
            {pkg.isFeatured && <div className="popular-badge">সবচেয়ে জনপ্রিয়</div>}
            
            <div className="card-header">
              <span className="pkg-group">{pkg.group}</span>
              <span className="pkg-badge">{pkg.badge}</span>
            </div>
            
            <div className="card-price">
              <h3>{pkg.price}</h3>
              <span>জনপ্রতি</span>
            </div>

            <ul className="card-features">
              <li><span className="icon">⏳</span> <strong>মেয়াদ:</strong> {pkg.duration}</li>
              <li><span className="icon">🕋</span> <strong>মক্কা:</strong> {pkg.makkah}</li>
              <li><span className="icon">🕌</span> <strong>মদিনা:</strong> {pkg.madinah}</li>
              <li><span className="icon">🍽️</span> ৩ বেলা উন্নতমানের বাংলা খাবার</li>
              <li><span className="icon">❄️</span> এসি রুম ও মিনায় এসি তাঁবু</li>
            </ul>

            {/* ৩. বাটনে onClick ইভেন্ট যুক্ত করা হয়েছে */}
            <button 
              className={`btn-book ${pkg.isFeatured ? 'btn-book-primary' : 'btn-book-secondary'}`}
              onClick={() => handleBookingClick(pkg.packageNameValue)}
            >
              বুকিং করুন
            </button>
          </div>
        ))}
      </div>

      {/* ৪. মোডাল কম্পোনেন্টটি এখানে কল করা হয়েছে */}
      <QuickBookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        // যদি QuickBookingModal-এ ডিফল্ট প্যাকেজ সিলেক্ট করার প্রপস পাস করতে চান, 
        // তবে QuickBookingModal.jsx এর ভেতরে initialPackage প্রপস রিসিভ করে নিতে পারেন।
      />
    </section>
  );
};

export default Packages;