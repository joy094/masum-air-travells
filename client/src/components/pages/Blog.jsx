import React from "react";
import "./Blog.css";

const Blog = () => {
  const blogs = [
    {
      id: 1,
      title: "ইসলামের দৃষ্টিতে সদাকাহর গুরুত্ব ও ফজিলত",
      date: "১০ এপ্রিল, ২০২৬",
      category: "ইসলামিক শিক্ষা",
      image:
        "https://images.unsplash.com/photo-1584551270941-62400e00888b?q=80&w=600&auto=format&fit=crop",
      excerpt:
        "সদাকাহ বা দান কেবল সম্পদ কমায় না, বরং এটি আপদ-বিপদ থেকে রক্ষা করে এবং অন্তরে প্রশান্তি আনে...",
    },
    {
      id: 2,
      title: "আসন্ন রমজান উপলক্ষে খাদ্য সামগ্রী বিতরণ প্রজেক্ট",
      date: "০৫ এপ্রিল, ২০২৬",
      category: "ইভেন্ট",
      image:
        "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=600&auto=format&fit=crop",
      excerpt:
        "পবিত্র রমজান মাসে অসহায় পরিবারের মুখে হাসি ফোটাতে আমরা নিয়েছি বিশেষ উদ্যোগ। আপনার ক্ষুদ্র দানে...",
    },
    {
      id: 3,
      title: "জাকাত ক্যালকুলেটর: আপনার জাকাত যেভাবে হিসাব করবেন",
      date: "০১ এপ্রিল, ২০২৬",
      category: "গাইডলাইন",
      image:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop",
      excerpt:
        "অনেকেই সঠিকভাবে জাকাত হিসাব করতে হিমশিম খান। সহজ কিছু নিয়মে আপনার সম্পদের পূর্ণ হিসাব জানুন এই ব্লগে...",
    },
  ];

  return (
    <div className="blog-container">
      <div className="blog-header">
        <h1>আমাদের ব্লগ ও আপডেট</h1>
        <p>দ্বীনি আলোচনা এবং আমাদের কার্যক্রমের নিয়মিত খবরাখবর</p>
      </div>

      <div className="blog-list">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.id}>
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
                আরও পড়ুন <i className="fa-solid fa-arrow-right-long"></i>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
