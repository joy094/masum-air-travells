import React from "react";

// ১. Hero কম্পোনেন্টটি ইমপোর্ট করা হলো
// (Hero.jsx ফাইলটি যদি একই ফোল্ডারে থাকে তবে "./Hero", আর অন্য ফোল্ডারে থাকলে পাথ পরিবর্তন হবে)
import Hero from "./Hero";

// আপনি চাইলে আপনার তৈরি করা অন্যান্য কম্পোনেন্টগুলোও এভাবে ইমপোর্ট করতে পারেন:
// import Packages from './Packages';
// import Gallery from './Gallery';
// import Blog from './Blog';

const Homepage = () => {
  return (
    <div className="homepage-wrapper">
      {/* ২. হিরো সেকশনটি এখানে কল করা হলো */}
      <Hero />

      {/* 
        ৩. এরপর একে একে আপনার অন্যান্য সেকশনগুলো নিচে কল করে দিতে পারেন।
        যেমন: 
        <Packages />
        <Gallery />
        <Blog />
      */}
    </div>
  );
};

export default Homepage;
