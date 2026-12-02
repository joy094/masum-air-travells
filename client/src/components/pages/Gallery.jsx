import React from "react";
import "./Gallery.css";

const Gallery = () => {
  // হজ্জ ও উমরাহ রিলেটেড ডেমো ছবির ডাটা (Unsplash লিঙ্ক সহ)
  const galleryImages = [
    {
      id: 1,
      src: "/img/Office2.jpeg", // কাবা শরীফ
      title: "অফিস ফটো",
    },
    {
      id: 2,
      src: "img/Office1.jpeg", // মদিনা মসজিদে নববী
      title: "অফিস ফটো",
    },
    {
      id: 3,
      src: "img/Office3.jpeg", // হজ্জযাত্রী/ইহরাম
      title: "অফিস ফটো",
    },
    {
      id: 4,
      src: "img/Office4.jpeg", // মিনার তাবু
      title: "অফিস ফটো",
    },
    {
      id: 5,
      src: "img/Office5.jpeg  ", // সাঈ করার দৃশ্য
      title: "স",
    },
    {
      id: 6,
      src: "img/Office6.jpeg", // জাবালে নূর
      title: "অফিস ফটো",
    },
    {
      id: 7,
      src: "img/Office7.jpeg", // গ্রুপ ছবি/সমবেত দোয়া
      title: "অফিস ফটো",
    },
    {
      id: 8,
      src: "/mansur.png", // মক্কা শহরের দৃশ্য
      title: "অফিস ফটো",
    },
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header animate-fade-up">
          <span className="gallery-badge">আমাদের গ্যালারি</span>
          {/* <h1 className="section-title">পবিত্র সফরের কিছু মুহূর্ত</h1> */}
          {/* <p className="section-subtitle">
            মাছুম এয়ার ট্রাভেলস্-এর সাথে হজ্জ ও উমরাহ পালনকারী হাজীদের পবিত্র মক্কা ও মদিনা ভ্রমণের কিছু দৃশ্য।
          </p> */}
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div 
              className={`gallery-item animate-fade-up delay-${(index % 4) + 1}`} 
              key={image.id}
            >
              <img
                src={image.src}
                alt={image.title}
                loading="lazy" /* ফাস্ট লোড হওয়ার জন্য খুবই জরুরি */
                className="gallery-img"
              />
              <div className="gallery-overlay">
                <div className="overlay-content">
                  <i className="fa-solid fa-magnifying-glass-plus"></i>
                  <span className="image-title">{image.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;