import React from "react";
import "./Gallery.css";

const Gallery = () => {
  // ডেমো ছবির ডাটা (CDN লিঙ্ক সহ)
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop",
      title: "খাদ্য সামগ্রী বিতরণ",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb8?q=80&w=600&auto=format&fit=crop",
      title: "এতিম শিশুদের সাথে সময়",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=600&auto=format&fit=crop",
      title: "মসজিদ ভিত্তিক শিক্ষা",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=600&auto=format&fit=crop",
      title: "শীতবস্ত্র বিতরণ কর্মসূচী",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop",
      title: "চিকিৎসা সহায়তা ক্যাম্প",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=600&auto=format&fit=crop",
      title: "ত্রাণ বিতরণ",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=600&auto=format&fit=crop",
      title: "পরিচ্ছন্নতা অভিযান",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1531206715517-5c0ba140ebd0?q=80&w=600&auto=format&fit=crop",
      title: "ইফতার মাহফিল",
    },
  ];

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h1>আমাদের কার্যক্রমের ছবি</h1>
        <p>
          সাবেল ফাউন্ডেশনের বিভিন্ন সামাজিক ও মানবিক কর্মকাণ্ডের কিছু মুহূর্ত
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image) => (
          <div className="gallery-item" key={image.id}>
            <img
              src={image.src}
              alt={image.title}
              loading="lazy" /* ফাস্ট লোড হওয়ার জন্য খুবই জরুরি */
              className="gallery-img"
            />
            <div className="gallery-overlay">
              <span className="image-title">{image.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
