import React from "react";
import "./Blog.css";

const Blog = () => {
  const blogs = [
    {
      id: 1,
      title: "হজ্জ ও উমরাহ পালনের সঠিক নিয়ম ও গুরুত্বপূর্ণ টিপস",
      date: "১০ এপ্রিল, ২০২৬",
      category: "হজ্জ গাইডলাইন",
      image:
        "https://images.unsplash.com/photo-1562194633-a4a96063f1a7?q=80&w=600&auto=format&fit=crop",
      excerpt:
        "পবিত্র হজ্জ বা উমরাহ পালনের পূর্বে ইরাম বাঁধা থেকে শুরু করে তাওয়াফ ও সাঈ করার নিয়মগুলো জেনে নেওয়া অত্যন্ত জরুরি। বিস্তারিত জানতে পড়ুন...",
    },
    {
      id: 2,
      title: "আসন্ন হজ্জ মৌসুম ২০২৬: আমাদের বিশেষ প্রস্তুতি ও সেবা",
      date: "০৫ এপ্রিল, ২০২৬",
      category: "এজেন্সি আপডেট",
      image:
        "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=600&auto=format&fit=crop",
      excerpt:
        "দীর্ঘ ২২ বছরের অভিজ্ঞতার আলোকে এ বছর হজ্জযাত্রীদের জন্য মক্কা ও মদিনায় রাখা হয়েছে উন্নত মানের আবাসন ও যাতায়াতের সুব্যবস্থা...",
    },
    {
      id: 3,
      title: "মক্কা ও মদিনায় জিয়ারতের ঐতিহাসিক স্থানসমূহ",
      date: "০১ এপ্রিল, ২০২৬",
      category: "ভ্রমণ টিপস",
      image:
        "https://images.unsplash.com/photo-1587170629463-a7f3f7a34928?q=80&w=600&auto=format&fit=crop",
      excerpt:
        "পবিত্র মক্কা এবং মদিনা শরীফে জিয়ারত করার মতো ঐতিহাসিক স্থান যেমন জাবালে নূর, মাসজিদে কুবা ইত্যাদির ইতিহাস ও গুরুত্ব...",
    },
  ];

  return (
    <section className="blog-section">
      <div className="blog-container">
        <div className="blog-header animate-fade-up">
          <span className="blog-badge">আমাদের ব্লগ ও আপডেট</span>
          <h1>হজ্জ ও উমরাহ বিষয়ক জরুরি নির্দেশিকা</h1>
          <p>পবিত্র সফরকে সহজ ও সুন্দর করতে আমাদের নিয়মিত ব্লগ ও আপডেটগুলো পড়ুন</p>
        </div>

        <div className="blog-list">
          {blogs.map((blog, index) => (
            <article 
              className={`blog-card animate-fade-up delay-${index + 1}`} 
              key={blog.id}
            >
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} loading="lazy" />
                <span className="blog-category">{blog.category}</span>
              </div>
              <div className="blog-info">
                <span className="blog-date">
                  <i className="fa-regular fa-calendar"></i> {blog.date}
                </span>
                <h2>{blog.title}</h2>
                <p>{blog.excerpt}</p>
                <button className="read-more-btn">
                  আরও পড়ুন <i className="fa-solid fa-arrow-right-long"></i>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;