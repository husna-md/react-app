

// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Route, Routes, NavLink } from "react-router-dom";

import VegItems from "./VegItems";
import NonVegItems from "./NonVegItems";
import SoftDrinks from "./SoftDrinks";
import Desserts from "./Desserts";
import Cart from "./Cart";
import Orders from "./Orders";
import Signup from "./Signup";
import Aboutus from "./Aboutus";
import Contactus from "./Contactus";
import Home from "./home";
import { useSelector } from "react-redux";

import { ToastContainer, toast } from "react-toastify";
import 'sweetalert2/dist/sweetalert2.min.css';

import "react-toastify/dist/ReactToastify.css";
function App() {
  let cartItems = useSelector((state) => state.cart) || [];
  const cartCount = cartItems.reduce((total, item) => total + (item.quantity || 0), 0);

  // compute total price (used by coupon logic)
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
    0
  );

  //State to hold coupon code
  const [couponCode, setCouponCode] = useState("");
  //State to hold coupon result in object form
  const [couponResult, setCouponResult] = useState({
    isValid: false,
    discountPercent: 0,
    discountAmount: 0,
  });

  // simple coupon lookup - adjust codes/percentages as you want
  const getCouponDiscount = (code, amount) => {
    if (!code) return { isValid: false, discountPercent: 0, discountAmount: 0 };

    const normalized = code.trim().toUpperCase();
    let discountPercent = 0;

    if (normalized === "SAVE10" || normalized === "DISCOUNT10") discountPercent = 10;
    else if (normalized === "SAVE20") discountPercent = 20;
    else if (normalized === "HALFOFF") discountPercent = 50;
    else return { isValid: false, discountPercent: 0, discountAmount: 0 };

    const discountAmount = parseFloat(((discountPercent / 100) * amount).toFixed(2));
    return { isValid: true, discountPercent, discountAmount };
  };

  //Function to handle coupon application
  const handleApplyCoupon = () => {
    const result = getCouponDiscount(couponCode, totalPrice);
    setCouponResult(result);

    // show toast for success / failure
    if (result.isValid) {
      toast.success(
        `Coupon applied — ${result.discountPercent}% off (₹${result.discountAmount})`
      );
    } else {
      toast.error("Invalid coupon code");
    }
  };

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "15px",
          backgroundColor: "black",
        }}
      >
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/vegitems"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          🥗 Veg Items
        </NavLink>

        <NavLink
          to="/nonvegitems"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          🍗 Non-Veg Items
        </NavLink>

        <NavLink
          to="/softdrinks"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          🍹 Soft Drinks
        </NavLink>

        <NavLink
          to="/desserts"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          🍰 Desserts
        </NavLink>

        <NavLink
          to="/cart"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          🛒 Cart {cartCount}
        </NavLink>

        <NavLink
          to="/orders"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          📦 Orders
        </NavLink>

        <NavLink
          to="/signup"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          📝 Signup
        </NavLink>

        <NavLink
          to="/aboutus"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          ℹ️ About Us
        </NavLink>

        <NavLink
          to="/contactus"
          style={({ isActive }) => ({
            color: isActive ? "green" : "white",
            textDecoration: "none",
          })}
        >
          📞 Contact Us
        </NavLink>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vegitems" element={<VegItems />} />
        <Route path="/nonvegitems" element={<NonVegItems />} />
        <Route path="/softdrinks" element={<SoftDrinks />} />
        <Route path="/desserts" element={<Desserts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/contactus" element={<Contactus />} />
      </Routes>

      {/* Toast container (top-level, only one) */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        pauseOnFocusLoss
        theme="light"
      />
    </BrowserRouter>
  );
}

export default App;
