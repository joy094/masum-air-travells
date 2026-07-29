import React from "react";
import "./Gallery.css";

const Gallery = () => {
  // হজ্জ ও উমরাহ রিলেটেড ডেমো ছবির ডাটা (Unsplash লিঙ্ক সহ)
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1562194633-a4a96063f1a7?q=80&w=600&auto=format&fit=crop", // কাবা শরীফ
      title: "পবিত্র কাবা শরীফ",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=600&auto=format&fit=crop", // মদিনা মসজিদে নববী
      title: "মসজিদে নববী, মদিনা",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1587975087336-0f53ac5b0910?q=80&w=600&auto=format&fit=crop", // হজ্জযাত্রী/ইহরাম
      title: "হজ্জের প্রস্তুতি",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1591977021689-d8998ab37c82?q=80&w=600&auto=format&fit=crop", // মিনার তাবু
      title: "মিনায় অবস্থান",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1589519352676-9a2337a48b60?q=80&w=600&auto=format&fit=crop", // সাঈ করার দৃশ্য
      title: "সাঈ সম্পন্ন করা",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1587170629463-a7f3f7a34928?q=80&w=600&auto=format&fit=crop", // জাবালে নূর
      title: "জাবালে নূর পাহাড়",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1542849394-33e901559060?q=80&w=600&auto=format&fit=crop", // গ্রুপ ছবি/সমবেত দোয়া
      title: "কাফেলা ও দোয়া",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1591604337133-7c2e494a2c2c?q=80&w=600&auto=format&fit=crop", // মক্কা শহরের দৃশ্য
      title: "পবিত্র মক্কা নগরী",
    },
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header animate-fade-up">
          <span className="gallery-badge">আমাদের গ্যালারি</span>
          <h1 className="section-title">পবিত্র সফরের কিছু মুহূর্ত</h1>
          <p className="section-subtitle">
            মাছুম এয়ার ট্রাভেলস্-এর সাথে হজ্জ ও উমরাহ পালনকারী হাজীদের পবিত্র মক্কা ও মদিনা ভ্রমণের কিছু দৃশ্য।
          </p>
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