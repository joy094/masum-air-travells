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

// Context & Hooks
import { useAuth } from "./context/auth";
import { useCart } from "./context/cart";

// Style
import "./App.css";

// Route Guards
import PrivateRoute from "./components/UserPrivateRoute/privateRoute";
import AdminRoute from "./components/AdminRoute/AdminRoute";

// Components & Pages

import Home from "./components/pages/HomePage";
import Register from "./components/pages/RegisterPage";
import Login from "./components/pages/LoginPage";
import Dashboard from "./components/UserPrivateRoute/UserDashboard";
import AdminDashboard from "./components/AdminRoute/AdminDashboard";
import Search from "./components/pages/Search";
import NotfoundPage from "./components/NotfoundPage";
import ForgotPassword from "./components/pages/FogetPassword";
import Layout from "./components/pages/Layout";

import AdminMenu from "./components/AdminRoute/AdminMenu";
import UserMenu from "./components/UserPrivateRoute/UserMenu";
import Orders from "./components/UserPrivateRoute/Orders";
import AdminOrders from "./components/AdminRoute/AdminOrder";
import Profile from "./components/UserPrivateRoute/Profile";
import CreateCategory from "./components/AdminRoute/CreateCategory";
import CreateProduct from "./components/AdminRoute/CreateProduct";
import Users from "./components/AdminRoute/Users";
import CartPage from "./components/UserPrivateRoute/Cart"; // Cart Page ইমপোর্ট

import ProductDetails from "./components/pages/ProductDetaills"; // Product Details Page ইমপোর্ট
import CategoryProduct from "./components/pages/CategoryProduct"; // Category Product Page ইমপোর্ট

import UpdateProduct from "./components/AdminRoute/UpdateProduct";
import Products from "./components/AdminRoute/Products";
import Activities from "./components/pages/Activities";
import Blog from "./components/pages/Blog";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Gallery from "./components/pages/Gallery";
import Membership from "./components/pages/Membership";
// ================= MAIN APP COMPONENT =================

const App = () => (
  <Routes>
    {/* মেইন লেআউট দিয়ে সব রাউটকে ঘিরে ফেলা হলো */}
    <Route path="/" element={<Layout />}>
      {/* পাবলিক রাউটসমূহ */}
      <Route index element={<Home />} />
      <Route path="activities" element={<Activities />} />
      <Route path="blog" element={<Blog />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="membership" element={<Membership />} />

      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="search/:keyword" element={<Search />} />
      <Route path="cart" element={<CartPage />} />
      <Route path="product/:slug" element={<ProductDetails />} />
      <Route path="category/:slug" element={<CategoryProduct />} />


      {/* ইউজার ড্যাশবোর্ড (Private) */}
      <Route path="dashboard/user" element={<PrivateRoute />}>
        <Route path="" element={<Dashboard />} />
        <Route path="user/profile" element={<Profile />} />
        <Route path="user/orders" element={<Orders />} />
      </Route>

      {/* এডমিন ড্যাশবোর্ড (Admin) */}
      <Route path="dashboard/admin" element={<AdminRoute />}>
        <Route path="" element={<AdminDashboard />} />
        <Route path="admin/create-category" element={<CreateCategory />} />
        <Route path="admin/products" element={<Products />} />
        <Route path="admin/update-product/:slug" element={<UpdateProduct />} />
        <Route path="admin/create-product" element={<CreateProduct />} />
        <Route path="admin/users" element={<Users />} />
        <Route path="admin/orders" element={<AdminOrders />} />
      </Route>

      {/* 404 Page */}
      <Route path="*" element={<NotfoundPage />} />
    </Route>
  </Routes>
);

export default App;
