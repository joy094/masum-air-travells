import {
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



// Style
import "./App.css";


// Components & Pages

import Home from "./components/pages/HomePage";

import Login from "./components/pages/LoginPage";


import NotfoundPage from "./components/NotfoundPage";

import Layout from "./components/pages/Layout";


import Itinerary from "./components/pages/Itinerary";
import Blog from "./components/pages/Blog";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Gallery from "./components/pages/Gallery";

import Packages from "./components/pages/Packages"; // Packages Page ইমপোর্ট
import TermsAndConditions from "./components/pages/TermsAndConditions"; // Terms and Conditions Page ইমপোর্ট
import LoginPage from "./components/pages/LoginPage"; // Login Page ইমপোর্ট
// ================= MAIN APP COMPONENT =================

const App = () => (
  <Routes>
    {/* মেইন লেআউট দিয়ে সব রাউটকে ঘিরে ফেলা হলো */}
    <Route path="/" element={<Layout />}>
      {/* পাবলিক রাউটসমূহ */}
      <Route index element={<Home />} />
      <Route path="packages" element={<Packages />} />
      <Route path="itinerary" element={<Itinerary />} />
      <Route path="blog" element={<Blog />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="terms-and-conditions" element={<TermsAndConditions />} />

      <Route path="login" element={<LoginPage />} />  


      {/* 404 Page */}
      <Route path="*" element={<NotfoundPage />} />
    </Route>
  </Routes>
);

export default App;
