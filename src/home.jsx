
// // src/components/Home.jsx
// import React, { useState } from "react";
// import { Carousel } from "react-responsive-carousel";
// import "react-responsive-carousel/lib/styles/carousel.min.css";

// function Home() {
//   const [location, setLocation] = useState("Hyderabad"); // ✅ default location

//   const categories = [
//     { name: "Pizza", img: "/images/category1.jpg" },
//     { name: "french fries", img: "/images/category2.jpg" },
//     { name: "chicken wings", img: "/images/category3.jpg" },
//     { name: "coca-cola", img: "/images/category4.jpg" },
//     { name: "gulab jamun", img: "/images/category5.jpg" },
//   ];

//   const restaurants = [
//     {
//       name: "Spicy Biryani House",
//       img: "/images/popular1.jpg",
//       rating: "4.5",
//       time: "30 mins",
//       price: "₹200 for two",
//     },
//     {
//       name: "Pizza Mania",
//       img: "/images/popular2.jpg",
//       rating: "4.2",
//       time: "25 mins",
//       price: "₹350 for two",
//     },
//     {
//       name: "Burger Hub",
//       img: "/images/popular3.jpg",
//       rating: "4.0",
//       time: "20 mins",
//       price: "₹150 for two",
//     },
//   ];

//   const deals = [
//     { text: "🔥 50% OFF on First Order", img: "/images/deals1.jpg" },
//     { text: "🎉 Free Delivery on Weekends", img: "/images/deals3.jpg" },
//     { text: "💳 20% Cashback with HDFC Bank", img: "/images/deals2.jpg" },
//   ];

//   const trending = [
//     { name: "Paneer Butter Masala", img: "/images/panner butter masala.jpg" },
//     { name: "Chicken pakoda", img: "/images/chicken pakoda.jpg" },
//     { name: "Cold Coffee", img: "/images/cold coffee.jpg" },
//   ];

//   return (
//     <div style={{ width: "100%", fontFamily: "system-ui, Arial, sans-serif" }}>
//       {/* Header */}
//       <div
//         style={{
//           position: "sticky",
//           top: 0,
//           zIndex: 10,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           padding: "12px 24px",
//           background: "rgba(255,255,255,0.95)",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//         }}
//       >
//         {/* Logo + Location Selector */}
//         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//           <img
//             src="/images/cravinglylogo.jpg"
//             alt="Logo"
//             style={{ width: 130, height: 100, objectFit: "contain" }}
//           />

//           {/* ✅ Location Selector */}
//           <select
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             style={{
//               padding: "6px 10px",
//               borderRadius: "8px",
//               border: "1px solid #aaa",
//               fontSize: "15px",
//               cursor: "pointer",
//             }}
//           >
//             <option value="Hyderabad">📍 Hyderabad</option>
//             <option value="Bangalore">📍 Bangalore</option>
//             <option value="Chennai">📍 Chennai</option>
//             <option value="Mumbai">📍 Mumbai</option>
//             <option value="Delhi">📍 Delhi</option>
//           </select>
//         </div>

//         {/* Search */}
//         <div style={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 12,
//               border: "2px solid #000",
//               borderRadius: 9999,
//               padding: "6px 12px",
//               background: "#fff",
//               width: "100%",
//               maxWidth: 600,
//             }}
//           >
//             <span style={{ fontSize: 18 }}>🔍</span>
//             <input
//               type="text"
//               placeholder={`Search food in ${location}...`}
//               style={{
//                 flexGrow: 1,
//                 border: "none",
//                 outline: "none",
//                 fontSize: 16,
//               }}
//             />
//           </div>
//         </div>

//         {/* Right side icons */}
//         <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
//           <span style={{ fontSize: 20, cursor: "pointer" }}>🛒</span>
//           <span style={{ fontSize: 20, cursor: "pointer" }}>👤 Login</span>
//         </div>
//       </div>

//       {/* Banner Carousel */}
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "1100px",
//           margin: "20px auto",
//           borderRadius: "28px",
//           overflow: "hidden",
//           boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
//         }}
//       >
//         <Carousel
//           showThumbs={false}
//           infiniteLoop
//           autoPlay
//           interval={2500}
//           showStatus={false}
//           emulateTouch
//         >
//           <div>
//             <img src="/images/one.jpg" alt="Offer 1" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/two.jpg" alt="Offer 2" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/four.jpg" alt="Offer 3" className="carousel-img" />
//           </div>
//         </Carousel>
//       </div>

//       {/* Categories */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🍴 Categories</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {categories.map((cat, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               textAlign: "center",
//               width: 120,
//               cursor: "pointer",
//               padding: 10,
//               border: "1px solid #eee",
//               borderRadius: 16,
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={cat.img}
//               alt={cat.name}
//               style={{
//                 width: 80,
//                 height: 80,
//                 objectFit: "cover",
//                 borderRadius: "50%", // ✅ circular
//               }}
//             />
//             <p style={{ marginTop: 8, fontWeight: 600 }}>{cat.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Popular Restaurants */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🏬 Popular Restaurants</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {restaurants.map((rest, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 280,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={rest.img}
//               alt={rest.name}
//               style={{ width: "100%", height: 160, objectFit: "contain" }}
//             />
//             <div style={{ padding: 12 }}>
//               <h3>{rest.name}</h3>
//               <p>⭐ {rest.rating} | ⏱️ {rest.time}</p>
//               <p style={{ color: "#555" }}>{rest.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Deals */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>💸 Deals & Offers</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {deals.map((deal, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 300,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={deal.img}
//               alt={deal.text}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{deal.text}</p>
//           </div>
//         ))}
//       </div>

//       {/* Trending Dishes */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🔥 Trending Dishes</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 40,
//         }}
//       >
//         {trending.map((dish, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 220,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={dish.img}
//               alt={dish.name}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{dish.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Footer */}
//       <footer
//         style={{
//           background: "#111",
//           color: "#fff",
//           textAlign: "center",
//           padding: "20px",
//         }}
//       >
//         <p>© 2025 cravingsby | Built with ❤️ by Husna.</p>
//         <p>
//           📧 Contact: support@cravingsby.com | 🌐 Privacy Policy | 📲 Follow us on
//           social media
//         </p>
//       </footer>

//       {/* CSS for image sizing & hover */}
//       <style>
//         {`
//           .carousel .slide img.carousel-img {
//             width: 100%;
//             height: 350px;
//             object-fit: contain;
//             background: #000;
//           }

//           /* Hover effect for all cards */
//           .hover-card:hover {
//             transform: scale(1.08);
//             box-shadow: 0 8px 18px rgba(0,0,0,0.25);
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default Home;


// // src/components/Home.jsx
// import React, { useState } from "react";
// import { Carousel } from "react-responsive-carousel";
// import "react-responsive-carousel/lib/styles/carousel.min.css";

// function Home() {
//   const [location, setLocation] = useState("Hyderabad"); 
//   const [searchQuery, setSearchQuery] = useState(""); 
//   const [suggestions, setSuggestions] = useState([]);

//   const categories = [
//     { name: "Pizza", img: "/images/category1.jpg" },
//     { name: "French Fries", img: "/images/category2.jpg" },
//     { name: "Chicken Wings", img: "/images/category3.jpg" },
//     { name: "Coca-Cola", img: "/images/category4.jpg" },
//     { name: "Gulab Jamun", img: "/images/category5.jpg" },
//   ];

//   const restaurants = [
//     {
//       name: "Spicy Biryani House",
//       img: "/images/popular1.jpg",
//       rating: "4.5",
//       time: "30 mins",
//       price: "₹200 for two",
//     },
//     {
//       name: "Pizza Mania",
//       img: "/images/popular2.jpg",
//       rating: "4.2",
//       time: "25 mins",
//       price: "₹350 for two",
//     },
//     {
//       name: "Burger Hub",
//       img: "/images/popular3.jpg",
//       rating: "4.0",
//       time: "20 mins",
//       price: "₹150 for two",
//     },
//   ];

//   const deals = [
//     { text: "🔥 50% OFF on First Order", img: "/images/deals1.jpg" },
//     { text: "🎉 Free Delivery on Weekends", img: "/images/deals3.jpg" },
//     { text: "💳 20% Cashback with HDFC Bank", img: "/images/deals2.jpg" },
//   ];

//   const trending = [
//     { name: "Paneer Butter Masala", img: "/images/panner butter masala.jpg" },
//     { name: "Chicken Pakoda", img: "/images/chicken pakoda.jpg" },
//     { name: "Cold Coffee", img: "/images/cold coffee.jpg" },
//   ];

//   // ✅ Make a combined list for searching
//   const allItems = [
//     ...categories.map((c) => c.name),
//     ...restaurants.map((r) => r.name),
//     ...deals.map((d) => d.text),
//     ...trending.map((t) => t.name),
//     // later we can add veg/non-veg/drinks/desserts here
//   ];

//   // ✅ Search handler
//   const handleSearch = (e) => {
//     const query = e.target.value;
//     setSearchQuery(query);

//     if (query.length > 0) {
//       const filtered = allItems.filter((item) =>
//         item.toLowerCase().includes(query.toLowerCase())
//       );
//       setSuggestions(filtered);
//     } else {
//       setSuggestions([]);
//     }
//   };

//   return (
//     <div style={{ width: "100%", fontFamily: "system-ui, Arial, sans-serif" }}>
//       {/* Header */}
//       <div
//         style={{
//           position: "sticky",
//           top: 0,
//           zIndex: 10,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           padding: "12px 24px",
//           background: "rgba(255,255,255,0.95)",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//         }}
//       >
//         {/* Logo + Location Selector */}
//         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//           <img
//             src="/images/cravinglylogo.jpg"
//             alt="Logo"
//             style={{ width: 130, height: 100, objectFit: "contain" }}
//           />
//           <select
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             style={{
//               padding: "6px 10px",
//               borderRadius: "8px",
//               border: "1px solid #aaa",
//               fontSize: "15px",
//               cursor: "pointer",
//             }}
//           >
//             <option value="Hyderabad">📍 Hyderabad</option>
//             <option value="Bangalore">📍 Bangalore</option>
//             <option value="Chennai">📍 Chennai</option>
//             <option value="Mumbai">📍 Mumbai</option>
//             <option value="Delhi">📍 Delhi</option>
//           </select>
//         </div>

//         {/* Search */}
//         <div style={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
//           <div style={{ position: "relative", width: "100%", maxWidth: 600 }}>
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 12,
//                 border: "2px solid #000",
//                 borderRadius: 9999,
//                 padding: "6px 12px",
//                 background: "#fff",
//                 width: "100%",
//               }}
//             >
//               <span style={{ fontSize: 18 }}>🔍</span>
//               <input
//                 type="text"
//                 placeholder={`Search food in ${location}...`}
//                 value={searchQuery}
//                 onChange={handleSearch}
//                 style={{
//                   flexGrow: 1,
//                   border: "none",
//                   outline: "none",
//                   fontSize: 16,
//                 }}
//               />
//             </div>

//             {/* ✅ Suggestions dropdown */}
//             {suggestions.length > 0 && (
//               <ul
//                 style={{
//                   position: "absolute",
//                   top: "45px",
//                   left: 0,
//                   right: 0,
//                   background: "#fff",
//                   border: "1px solid #ccc",
//                   borderRadius: "8px",
//                   maxHeight: "200px",
//                   overflowY: "auto",
//                   zIndex: 99,
//                   listStyle: "none",
//                   margin: 0,
//                   padding: "5px 0",
//                 }}
//               >
//                 {suggestions.map((s, i) => (
//                   <li
//                     key={i}
//                     style={{
//                       padding: "8px 12px",
//                       cursor: "pointer",
//                     }}
//                     onClick={() => {
//                       setSearchQuery(s);
//                       setSuggestions([]);
//                     }}
//                   >
//                     {s}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>

//         {/* Right side icons */}
//         <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
//           <span style={{ fontSize: 20, cursor: "pointer" }}>🛒</span>
//           <span style={{ fontSize: 20, cursor: "pointer" }}>👤 Login</span>
//         </div>
//       </div>

//       {/* ✅ All your old sections remain here */}
//       {/* Banner Carousel */}
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "1100px",
//           margin: "20px auto",
//           borderRadius: "28px",
//           overflow: "hidden",
//           boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
//         }}
//       >
//         <Carousel
//           showThumbs={false}
//           infiniteLoop
//           autoPlay
//           interval={2500}
//           showStatus={false}
//           emulateTouch
//         >
//           <div>
//             <img src="/images/one.jpg" alt="Offer 1" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/two.jpg" alt="Offer 2" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/four.jpg" alt="Offer 3" className="carousel-img" />
//           </div>
//         </Carousel>
//       </div>

//       {/* Categories */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🍴 Categories</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {categories.map((cat, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               textAlign: "center",
//               width: 120,
//               cursor: "pointer",
//               padding: 10,
//               border: "1px solid #eee",
//               borderRadius: 16,
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={cat.img}
//               alt={cat.name}
//               style={{
//                 width: 80,
//                 height: 80,
//                 objectFit: "cover",
//                 borderRadius: "50%",
//               }}
//             />
//             <p style={{ marginTop: 8, fontWeight: 600 }}>{cat.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Popular Restaurants */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🏬 Popular Restaurants</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {restaurants.map((rest, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 280,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={rest.img}
//               alt={rest.name}
//               style={{ width: "100%", height: 160, objectFit: "contain" }}
//             />
//             <div style={{ padding: 12 }}>
//               <h3>{rest.name}</h3>
//               <p>⭐ {rest.rating} | ⏱️ {rest.time}</p>
//               <p style={{ color: "#555" }}>{rest.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Deals */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>💸 Deals & Offers</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {deals.map((deal, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 300,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={deal.img}
//               alt={deal.text}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{deal.text}</p>
//           </div>
//         ))}
//       </div>

//       {/* Trending Dishes */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🔥 Trending Dishes</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 40,
//         }}
//       >
//         {trending.map((dish, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 220,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={dish.img}
//               alt={dish.name}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{dish.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Footer */}
//       <footer
//         style={{
//           background: "#111",
//           color: "#fff",
//           textAlign: "center",
//           padding: "20px",
//         }}
//       >
//         <p>© 2025 cravingly | Built with ❤️ by Husna.</p>
//         <p>
//           📧 Contact: support@cravingsby.com | 🌐 Privacy Policy | 📲 Follow us on
//           social media
//         </p>
//       </footer>

//       {/* CSS for image sizing & hover */}
//       <style>
//         {`
//           .carousel .slide img.carousel-img {
//             width: 100%;
//             height: 350px;
//             object-fit: contain;
//             background: #000;
//           }
//           .hover-card:hover {
//             transform: scale(1.08);
//             box-shadow: 0 8px 18px rgba(0,0,0,0.25);
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default Home;

// // src/components/Home.jsx
// import React, { useState } from "react";
// import { Carousel } from "react-responsive-carousel";
// import "react-responsive-carousel/lib/styles/carousel.min.css";

// function Home() {
//   const [location, setLocation] = useState("Hyderabad");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [vegMode, setVegMode] = useState(true); // ✅ default Veg

//   const categories = [
//     { name: "Pizza", img: "/images/category1.jpg" },
//     { name: "French Fries", img: "/images/category2.jpg" },
//     { name: "Chicken Wings", img: "/images/category3.jpg" },
//     { name: "Coca-Cola", img: "/images/category4.jpg" },
//     { name: "Gulab Jamun", img: "/images/category5.jpg" },
//   ];

//   const restaurants = [
//     {
//       name: "Spicy Biryani House",
//       img: "/images/popular1.jpg",
//       rating: "4.5",
//       time: "30 mins",
//       price: "₹200 for two",
//     },
//     {
//       name: "Pizza Mania",
//       img: "/images/popular2.jpg",
//       rating: "4.2",
//       time: "25 mins",
//       price: "₹350 for two",
//     },
//     {
//       name: "Burger Hub",
//       img: "/images/popular3.jpg",
//       rating: "4.0",
//       time: "20 mins",
//       price: "₹150 for two",
//     },
//   ];

//   const deals = [
//     { text: "🔥 50% OFF on First Order", img: "/images/deals1.jpg" },
//     { text: "🎉 Free Delivery on Weekends", img: "/images/deals3.jpg" },
//     { text: "💳 20% Cashback with HDFC Bank", img: "/images/deals2.jpg" },
//   ];

//   const trending = [
//     { name: "Paneer Butter Masala", img: "/images/panner butter masala.jpg" },
//     { name: "Chicken Pakoda", img: "/images/chicken pakoda.jpg" },
//     { name: "Cold Coffee", img: "/images/cold coffee.jpg" },
//   ];

//   // ✅ Make a combined list for searching
//   const allItems = [
//     ...categories.map((c) => c.name),
//     ...restaurants.map((r) => r.name),
//     ...deals.map((d) => d.text),
//     ...trending.map((t) => t.name),
//   ];

//   // ✅ Search handler
//   const handleSearch = (e) => {
//     const query = e.target.value;
//     setSearchQuery(query);

//     if (query.length > 0) {
//       const filtered = allItems.filter((item) =>
//         item.toLowerCase().includes(query.toLowerCase())
//       );
//       setSuggestions(filtered);
//     } else {
//       setSuggestions([]);
//     }
//   };

//   return (
//     <div style={{ width: "100%", fontFamily: "system-ui, Arial, sans-serif" }}>
//       {/* ================= HEADER ================= */}
//       <div
//         style={{
//           position: "sticky",
//           top: 0,
//           zIndex: 10,
//           padding: "12px 16px",
//           background: "linear-gradient(to right, #e0f2ff, #ffe0eb)",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//         }}
//       >
//         {/* Top Row */}
//         <div style={{ display: "flex", justifyContent: "space-between" }}>
//           {/* Location + Address */}
//           <div>
//             <h3 style={{ fontWeight: "bold", fontSize: "16px" }}>
//               📍 BGR Anupama Ladies ⬇
//             </h3>
//             <p style={{ fontSize: "13px", color: "#444" }}>
//               Shanthi Nagar, Ameerpet, Hyderabad
//             </p>
//           </div>

//           {/* Right Side Icons */}
//           <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//             <button
//               style={{
//                 fontSize: "13px",
//                 fontWeight: "600",
//                 padding: "4px 10px",
//                 borderRadius: "20px",
//                 background: "#f9e19c",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               JOIN GOLD
//             </button>
//             <div
//               style={{
//                 width: 32,
//                 height: 32,
//                 borderRadius: "50%",
//                 background: "#b3d9ff",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontWeight: "bold",
//               }}
//             >
//               H
//             </div>
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div style={{ marginTop: "10px", position: "relative" }}>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               border: "1px solid #aaa",
//               borderRadius: "8px",
//               padding: "6px 10px",
//               background: "#fff",
//             }}
//           >
//             <span style={{ fontSize: 18 }}>🔍</span>
//             <input
//               type="text"
//               placeholder="Restaurant name or a dish..."
//               value={searchQuery}
//               onChange={handleSearch}
//               style={{
//                 flexGrow: 1,
//                 border: "none",
//                 outline: "none",
//                 fontSize: 15,
//                 marginLeft: 8,
//               }}
//             />
//             <span style={{ fontSize: 18, cursor: "pointer" }}>🎤</span>
//           </div>

//           {/* Suggestions Dropdown */}
//           {suggestions.length > 0 && (
//             <ul
//               style={{
//                 position: "absolute",
//                 top: "40px",
//                 left: 0,
//                 right: 0,
//                 background: "#fff",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 maxHeight: "180px",
//                 overflowY: "auto",
//                 listStyle: "none",
//                 margin: 0,
//                 padding: "5px 0",
//                 zIndex: 99,
//               }}
//             >
//               {suggestions.map((s, i) => (
//                 <li
//                   key={i}
//                   style={{ padding: "8px 12px", cursor: "pointer" }}
//                   onClick={() => {
//                     setSearchQuery(s);
//                     setSuggestions([]);
//                   }}
//                 >
//                   {s}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         {/* Veg Toggle */}
//         <div
//           style={{
//             marginTop: "8px",
//             display: "flex",
//             justifyContent: "flex-end",
//             alignItems: "center",
//             gap: "8px",
//           }}
//         >
//           <span style={{ fontSize: 13, fontWeight: "600" }}>
//             {vegMode ? "VEG MODE" : "NON-VEG MODE"}
//           </span>
//           <label className="switch">
//             <input
//               type="checkbox"
//               checked={vegMode}
//               onChange={() => setVegMode(!vegMode)}
//             />
//             <span className="slider round"></span>
//           </label>
//         </div>
//       </div>

//       {/* ================= OLD CONTENT ================= */}
//       {/* Banner Carousel */}
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "1100px",
//           margin: "20px auto",
//           borderRadius: "28px",
//           overflow: "hidden",
//           boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
//         }}
//       >
//         <Carousel
//           showThumbs={false}
//           infiniteLoop
//           autoPlay
//           interval={2500}
//           showStatus={false}
//           emulateTouch
//         >
//           <div>
//             <img src="/images/one.jpg" alt="Offer 1" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/two.jpg" alt="Offer 2" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/four.jpg" alt="Offer 3" className="carousel-img" />
//           </div>
//         </Carousel>
//       </div>

//       {/* Categories */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🍴 Categories</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {categories.map((cat, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               textAlign: "center",
//               width: 120,
//               cursor: "pointer",
//               padding: 10,
//               border: "1px solid #eee",
//               borderRadius: 16,
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={cat.img}
//               alt={cat.name}
//               style={{
//                 width: 80,
//                 height: 80,
//                 objectFit: "cover",
//                 borderRadius: "50%",
//               }}
//             />
//             <p style={{ marginTop: 8, fontWeight: 600 }}>{cat.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Popular Restaurants */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🏬 Popular Restaurants</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {restaurants.map((rest, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 280,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={rest.img}
//               alt={rest.name}
//               style={{ width: "100%", height: 160, objectFit: "contain" }}
//             />
//             <div style={{ padding: 12 }}>
//               <h3>{rest.name}</h3>
//               <p>⭐ {rest.rating} | ⏱️ {rest.time}</p>
//               <p style={{ color: "#555" }}>{rest.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Deals */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>💸 Deals & Offers</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {deals.map((deal, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 300,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={deal.img}
//               alt={deal.text}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{deal.text}</p>
//           </div>
//         ))}
//       </div>

//       {/* Trending */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🔥 Trending Dishes</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 40,
//         }}
//       >
//         {trending.map((dish, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 220,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={dish.img}
//               alt={dish.name}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{dish.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Footer */}
//       <footer
//         style={{
//           background: "#111",
//           color: "#fff",
//           textAlign: "center",
//           padding: "20px",
//         }}
//       >
//         <p>© 2025 cravingly | Built with ❤️ by Husna.</p>
//         <p>
//           📧 Contact: support@cravingsby.com | 🌐 Privacy Policy | 📲 Follow us
//           on social media
//         </p>
//       </footer>

//       {/* Extra CSS */}
//       <style>
//         {`
//           .carousel .slide img.carousel-img {
//             width: 100%;
//             height: 350px;
//             object-fit: contain;
//             background: #000;
//           }
//           .hover-card:hover {
//             transform: scale(1.08);
//             box-shadow: 0 8px 18px rgba(0,0,0,0.25);
//           }
//           /* Veg/NonVeg Toggle Switch */
//           .switch {
//             position: relative;
//             display: inline-block;
//             width: 40px;
//             height: 20px;
//           }
//           .switch input { display: none; }
//           .slider {
//             position: absolute;
//             cursor: pointer;
//             top: 0; left: 0; right: 0; bottom: 0;
//             background-color: #ccc;
//             transition: 0.4s;
//             border-radius: 20px;
//           }
//           .slider:before {
//             position: absolute;
//             content: "";
//             height: 14px; width: 14px;
//             left: 3px; bottom: 3px;
//             background-color: white;
//             transition: 0.4s;
//             border-radius: 50%;
//           }
//           input:checked + .slider {
//             background-color: #4caf50;
//           }
//           input:checked + .slider:before {
//             transform: translateX(20px);
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default Home;

// // src/components/Home.jsx
// import React, { useState, useEffect, useRef } from "react";
// import { Carousel } from "react-responsive-carousel";
// import "react-responsive-carousel/lib/styles/carousel.min.css";

// function Home() {
//   const [location, setLocation] = useState({
//     name: "BGR Anupama Ladies",
//     address: "Shanthi Nagar, Ameerpet, Hyderabad",
//   });
//   const [showDropdown, setShowDropdown] = useState(false);
//   const dropdownRef = useRef(null);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [vegMode, setVegMode] = useState(true); // ✅ default Veg

//   // ✅ Ameerpet restaurant locations
//   const locations = [
//     { name: "BGR Anupama Ladies", address: "Shanthi Nagar, Ameerpet, Hyderabad" },
//     { name: "Paradise Biryani", address: "Ameerpet Metro Station, Hyderabad" },
//     { name: "Chutneys", address: "Leelanagar, Ameerpet, Hyderabad" },
//     { name: "Sri Kanya Comfort", address: "Satyam Theatre Rd, Ameerpet" },
//     { name: "Blue Fox", address: "Mythri Vihar, Ameerpet" },
//     { name: "Santosh Dhaba", address: "Near Big Bazaar, Ameerpet" },
//     { name: "Domino's Pizza", address: "Sarathi Studios Rd, Ameerpet" },
//     { name: "McDonald's", address: "Opp. South India Shopping Mall, Ameerpet" },
//     { name: "KFC", address: "Satyam Theatre Cross Road, Ameerpet" },
//     { name: "Minerva Coffee Shop", address: "Opp. Elephant House, Ameerpet" },
//     { name: "Almond House", address: "Opp. HUDA Complex, Ameerpet" },
//     { name: "Hotel Sitara Grand", address: "Near Maitrivanam, Ameerpet" },
//     { name: "Swagath De Royal", address: "Near Yousufguda Checkpost" },
//     { name: "Hyderabad House", address: "Near Sarathi Studios, Ameerpet" },
//     { name: "Annapurna Mess", address: "Shiv Bagh Colony, Ameerpet" },
//   ];

//   const categories = [
//     { name: "Pizza", img: "/images/category1.jpg" },
//     { name: "French Fries", img: "/images/category2.jpg" },
//     { name: "Chicken Wings", img: "/images/category3.jpg" },
//     { name: "Coca-Cola", img: "/images/category4.jpg" },
//     { name: "Gulab Jamun", img: "/images/category5.jpg" },
//   ];

//   const restaurants = [
//     {
//       name: "Spicy Biryani House",
//       img: "/images/popular1.jpg",
//       rating: "4.5",
//       time: "30 mins",
//       price: "₹200 for two",
//     },
//     {
//       name: "Pizza Mania",
//       img: "/images/popular2.jpg",
//       rating: "4.2",
//       time: "25 mins",
//       price: "₹350 for two",
//     },
//     {
//       name: "Burger Hub",
//       img: "/images/popular3.jpg",
//       rating: "4.0",
//       time: "20 mins",
//       price: "₹150 for two",
//     },
//   ];

//   const deals = [
//     { text: "🔥 50% OFF on First Order", img: "/images/deals1.jpg" },
//     { text: "🎉 Free Delivery on Weekends", img: "/images/deals3.jpg" },
//     { text: "💳 20% Cashback with HDFC Bank", img: "/images/deals2.jpg" },
//   ];

//   const trending = [
//     { name: "Paneer Butter Masala", img: "/images/panner butter masala.jpg" },
//     { name: "Chicken Pakoda", img: "/images/chicken pakoda.jpg" },
//     { name: "Cold Coffee", img: "/images/cold coffee.jpg" },
//   ];

//   // ✅ Make a combined list for searching
//   const allItems = [
//     ...categories.map((c) => c.name),
//     ...restaurants.map((r) => r.name),
//     ...deals.map((d) => d.text),
//     ...trending.map((t) => t.name),
//   ];

//   // ✅ Search handler
//   const handleSearch = (e) => {
//     const query = e.target.value;
//     setSearchQuery(query);

//     if (query.length > 0) {
//       const filtered = allItems.filter((item) =>
//         item.toLowerCase().includes(query.toLowerCase())
//       );
//       setSuggestions(filtered);
//     } else {
//       setSuggestions([]);
//     }
//   };

//   // ✅ Close dropdown on outside click
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowDropdown(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div style={{ width: "100%", fontFamily: "system-ui, Arial, sans-serif" }}>
//       {/* ================= HEADER ================= */}
//       <div
//         style={{
//           position: "sticky",
//           top: 0,
//           zIndex: 10,
//           padding: "12px 16px",
//           background: "linear-gradient(to right, #e0f2ff, #ffe0eb)",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//         }}
//       >
//         {/* Top Row */}
//         <div style={{ display: "flex", justifyContent: "space-between" }}>
//           {/* Location + Address */}
//           <div ref={dropdownRef} style={{ position: "relative" }}>
//             <h3
//               style={{ fontWeight: "bold", fontSize: "16px", cursor: "pointer" }}
//               onClick={() => setShowDropdown(!showDropdown)}
//             >
//               📍 {location.name} ⬇
//             </h3>
//             <p style={{ fontSize: "13px", color: "#444" }}>{location.address}</p>

//             {showDropdown && (
//               <ul
//                 style={{
//                   position: "absolute",
//                   top: "45px",
//                   left: 0,
//                   background: "#fff",
//                   border: "1px solid #ccc",
//                   borderRadius: "8px",
//                   listStyle: "none",
//                   padding: "8px 0",
//                   margin: 0,
//                   width: 260,
//                   maxHeight: 250,
//                   overflowY: "auto",
//                   boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
//                   zIndex: 99,
//                 }}
//               >
//                 {locations.map((loc, idx) => (
//                   <li
//                     key={idx}
//                     onClick={() => {
//                       setLocation(loc);
//                       setShowDropdown(false);
//                     }}
//                     style={{
//                       padding: "8px 12px",
//                       cursor: "pointer",
//                       fontSize: "14px",
//                       borderBottom: "1px solid #eee",
//                     }}
//                   >
//                     <strong>{loc.name}</strong>
//                     <br />
//                     <span style={{ fontSize: "12px", color: "#666" }}>
//                       {loc.address}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Right Side Icons */}
//           <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//             <button
//               style={{
//                 fontSize: "13px",
//                 fontWeight: "600",
//                 padding: "4px 10px",
//                 borderRadius: "20px",
//                 background: "#f9e19c",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               JOIN GOLD
//             </button>
//             <div
//               style={{
//                 width: 32,
//                 height: 32,
//                 borderRadius: "50%",
//                 background: "#b3d9ff",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontWeight: "bold",
//               }}
//             >
//               H
//             </div>
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div style={{ marginTop: "10px", position: "relative" }}>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               border: "1px solid #aaa",
//               borderRadius: "8px",
//               padding: "6px 10px",
//               background: "#fff",
//             }}
//           >
//             <span style={{ fontSize: 18 }}>🔍</span>
//             <input
//               type="text"
//               placeholder="Restaurant name or a dish..."
//               value={searchQuery}
//               onChange={handleSearch}
//               style={{
//                 flexGrow: 1,
//                 border: "none",
//                 outline: "none",
//                 fontSize: 15,
//                 marginLeft: 8,
//               }}
//             />
//             <span style={{ fontSize: 18, cursor: "pointer" }}>🎤</span>
//           </div>

//           {/* Suggestions Dropdown */}
//           {suggestions.length > 0 && (
//             <ul
//               style={{
//                 position: "absolute",
//                 top: "40px",
//                 left: 0,
//                 right: 0,
//                 background: "#fff",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 maxHeight: "180px",
//                 overflowY: "auto",
//                 listStyle: "none",
//                 margin: 0,
//                 padding: "5px 0",
//                 zIndex: 99,
//               }}
//             >
//               {suggestions.map((s, i) => (
//                 <li
//                   key={i}
//                   style={{ padding: "8px 12px", cursor: "pointer" }}
//                   onClick={() => {
//                     setSearchQuery(s);
//                     setSuggestions([]);
//                   }}
//                 >
//                   {s}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         {/* Veg Toggle */}
//         <div
//           style={{
//             marginTop: "8px",
//             display: "flex",
//             justifyContent: "flex-end",
//             alignItems: "center",
//             gap: "8px",
//           }}
//         >
//           <span style={{ fontSize: 13, fontWeight: "600" }}>
//             {vegMode ? "VEG MODE" : "NON-VEG MODE"}
//           </span>
//           <label className="switch">
//             <input
//               type="checkbox"
//               checked={vegMode}
//               onChange={() => setVegMode(!vegMode)}
//             />
//             <span className="slider round"></span>
//           </label>
//         </div>
//       </div>

//       {/* ================= OLD CONTENT ================= */}
//       {/* Banner Carousel */}
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "1100px",
//           margin: "20px auto",
//           borderRadius: "28px",
//           overflow: "hidden",
//           boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
//         }}
//       >
//         <Carousel
//           showThumbs={false}
//           infiniteLoop
//           autoPlay
//           interval={2500}
//           showStatus={false}
//           emulateTouch
//         >
//           <div>
//             <img src="/images/one.jpg" alt="Offer 1" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/two.jpg" alt="Offer 2" className="carousel-img" />
//           </div>
//           <div>
//             <img src="/images/four.jpg" alt="Offer 3" className="carousel-img" />
//           </div>
//         </Carousel>
//       </div>

//       {/* Categories */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🍴 Categories</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {categories.map((cat, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               textAlign: "center",
//               width: 120,
//               cursor: "pointer",
//               padding: 10,
//               border: "1px solid #eee",
//               borderRadius: 16,
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={cat.img}
//               alt={cat.name}
//               style={{
//                 width: 80,
//                 height: 80,
//                 objectFit: "cover",
//                 borderRadius: "50%",
//               }}
//             />
//             <p style={{ marginTop: 8, fontWeight: 600 }}>{cat.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Popular Restaurants */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🏬 Popular Restaurants</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {restaurants.map((rest, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 280,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={rest.img}
//               alt={rest.name}
//               style={{ width: "100%", height: 160, objectFit: "contain" }}
//             />
//             <div style={{ padding: 12 }}>
//               <h3>{rest.name}</h3>
//               <p>
//                 ⭐ {rest.rating} | ⏱️ {rest.time}
//               </p>
//               <p style={{ color: "#555" }}>{rest.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Deals */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>💸 Deals & Offers</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 30,
//         }}
//       >
//         {deals.map((deal, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 300,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={deal.img}
//               alt={deal.text}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{deal.text}</p>
//           </div>
//         ))}
//       </div>

//       {/* Trending */}
//       <h2 style={{ margin: "20px", fontSize: 22 }}>🔥 Trending Dishes</h2>
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           justifyContent: "center",
//           flexWrap: "wrap",
//           marginBottom: 40,
//         }}
//       >
//         {trending.map((dish, idx) => (
//           <div
//             key={idx}
//             className="hover-card"
//             style={{
//               width: 220,
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               background: "#fff",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//           >
//             <img
//               src={dish.img}
//               alt={dish.name}
//               style={{ width: "100%", height: 150, objectFit: "contain" }}
//             />
//             <p style={{ padding: 10, fontWeight: 600 }}>{dish.name}</p>
//           </div>
//         ))}
//       </div>

//       {/* Footer */}
//       <footer
//         style={{
//           background: "#111",
//           color: "#fff",
//           textAlign: "center",
//           padding: "20px",
//         }}
//       >
//         <p>© 2025 cravingly | Built with ❤️ by Husna.</p>
//         <p>
//           📧 Contact: support@cravingsby.com | 🌐 Privacy Policy | 📲 Follow us
//           on social media
//         </p>
//       </footer>

//       {/* Extra CSS */}
//       <style>
//         {`
//           .carousel .slide img.carousel-img {
//             width: 100%;
//             height: 350px;
//             object-fit: contain;
//             background: #000;
//           }
//           .hover-card:hover {
//             transform: scale(1.08);
//             box-shadow: 0 8px 18px rgba(0,0,0,0.25);
//           }
//           /* Veg/NonVeg Toggle Switch */
//           .switch {
//             position: relative;
//             display: inline-block;
//             width: 40px;
//             height: 20px;
//           }
//           .switch input { display: none; }
//           .slider {
//             position: absolute;
//             cursor: pointer;
//             top: 0; left: 0; right: 0; bottom: 0;
//             background-color: #ccc;
//             transition: 0.4s;
//             border-radius: 20px;
//           }
//           .slider:before {
//             position: absolute;
//             content: "";
//             height: 14px; width: 14px;
//             left: 3px; bottom: 3px;
//             background-color: white;
//             transition: 0.4s;
//             border-radius: 50%;
//           }
//           input:checked + .slider {
//             background-color: #4caf50;
//           }
//           input:checked + .slider:before {
//             transform: translateX(20px);
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default Home;

// src/components/Home.jsx
import React, { useState, useEffect, useRef } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function Home() {
  const [location, setLocation] = useState({
    name: "BGR Anupama Ladies",
    address: "Shanthi Nagar, Ameerpet, Hyderabad",
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [vegMode, setVegMode] = useState(true);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  // Locations
  const locations = [
    { name: "BGR Anupama Ladies", address: "Shanthi Nagar, Ameerpet, Hyderabad" },
    { name: "V raj womens pg", address: "Ameerpet Metro Station, Hyderabad" },
    { name: "sathyam theatre road", address: "Leelanagar, Ameerpet, Hyderabad" },
    { name: "sr nagar", address: "Satyam Theatre Rd, Ameerpet" },
    { name: "krishna nagar", address: "Mythri Vihar, Ameerpet" },
    { name: "Touli chowki", address: "Near Big Bazaar, Ameerpet" },
    { name: "tank bund crossroad", address: "Sarathi Studios Rd, Ameerpet" },
    { name: "sr metro station road", address: "Opp. South India Shopping Mall, Ameerpet" },
    { name: "wirla mens pg", address: "Satyam Theatre Cross Road, Ameerpet" },
    { name: "vvr mens pg", address: "Opp. Elephant House, Ameerpet" },
    { name: "Almond House", address: "Opp. HUDA Complex, Ameerpet" },
    { name: " Sitara Grand new area", address: "Near Maitrivanam, Ameerpet" },
    { name: "Swagath De Royal", address: "Near Yousufguda Checkpost" },
    { name: "Hyderabad House", address: "Near Sarathi Studios, Ameerpet" },
    { name: "Annapurna Mess", address: "Shiv Bagh Colony, Ameerpet" },
  ];

  // Categories
  const categories = [
    { name: "Pizza", img: "/images/category1.jpg" },
    { name: "French Fries", img: "/images/category2.jpg" },
    { name: "Chicken Wings", img: "/images/category3.jpg" },
    { name: "Coca-Cola", img: "/images/category4.jpg" },
    { name: "Gulab Jamun", img: "/images/category5.jpg" },
  ];

  // Restaurants
  const restaurants = [
    {
      name: "Spicy Biryani House",
      img: "/images/popular1.jpg",
      rating: "4.5",
      time: "30 mins",
      price: "₹200 for two",
    },
    {
      name: "Pizza Mania",
      img: "/images/popular2.jpg",
      rating: "4.2",
      time: "25 mins",
      price: "₹350 for two",
    },
    {
      name: "Burger Hub",
      img: "/images/popular3.jpg",
      rating: "4.0",
      time: "20 mins",
      price: "₹150 for two",
    },
  ];

  // Deals
  const deals = [
    { text: "🔥 50% OFF on First Order", img: "/images/deals1.jpg" },
    { text: "🎉 Free Delivery on Weekends", img: "/images/deals3.jpg" },
    { text: "💳 20% Cashback with HDFC Bank", img: "/images/deals2.jpg" },
  ];

  // Trending
  const trending = [
    { name: "Paneer Butter Masala", img: "/images/panner butter masala.jpg" },
    { name: "Chicken Pakoda", img: "/images/chicken pakoda.jpg" },
    { name: "Cold Coffee", img: "/images/cold coffee.jpg" },
  ];

  // Combine all searchable items
  const allItems = [
    ...categories.map((c) => c.name),
    ...restaurants.map((r) => r.name),
    ...deals.map((d) => d.text),
    ...trending.map((t) => t.name),
  ];

  // Search handler
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      const filtered = allItems.filter((item) =>
        item.toLowerCase().startsWith(query.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  // Voice search
  const handleVoiceSearch = () => {
    if (!SpeechRecognition) {
      alert("Your browser does not support voice search.");
      return;
    }

    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setSuggestions(
          allItems.filter((item) =>
            item.toLowerCase().startsWith(transcript.toLowerCase())
          )
        );
        setListening(false);
      };

      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  // Close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div style={{ width: "100%", fontFamily: "system-ui, Arial, sans-serif" }}>
      {/* ================= HEADER ================= */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          padding: "12px 16px",
          background: "linear-gradient(to right, #e0f2ff, #ffe0eb)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div ref={dropdownRef} style={{ position: "relative" }}>
            <h3
              style={{ fontWeight: "bold", fontSize: "16px", cursor: "pointer" }}
              onClick={() => setShowDropdown(!showDropdown)}
            >
              📍 {location.name} ⬇
            </h3>
            <p style={{ fontSize: "13px", color: "#444" }}>{location.address}</p>

            {showDropdown && (
              <ul
                style={{
                  position: "absolute",
                  top: "45px",
                  left: 0,
                  background: "#fff",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  listStyle: "none",
                  padding: "8px 0",
                  margin: 0,
                  width: 260,
                  maxHeight: 250,
                  overflowY: "auto",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                  zIndex: 99,
                }}
              >
                {locations.map((loc, idx) => (
                  <li
                    key={idx}
                    onClick={() => {
                      setLocation(loc);
                      setShowDropdown(false);
                    }}
                    style={{
                      padding: "8px 12px",
                      cursor: "pointer",
                      fontSize: "14px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    <strong>{loc.name}</strong>
                    <br />
                    <span style={{ fontSize: "12px", color: "#666" }}>
                      {loc.address}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              style={{
                fontSize: "13px",
                fontWeight: "600",
                padding: "4px 10px",
                borderRadius: "20px",
                background: "#f9e19c",
                border: "none",
                cursor: "pointer",
              }}
            >
              JOIN GOLD
            </button>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "#b3d9ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
              }}
            >
              H
            </div>
          </div>
        </div>

        {/* Search + Voice */}
        <div style={{ marginTop: "10px", position: "relative" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #aaa",
              borderRadius: "8px",
              padding: "6px 10px",
              background: "#fff",
            }}
          >
            <span style={{ fontSize: 18 }}>🔍</span>
            <input
              type="text"
              placeholder="Restaurant name or a dish..."
              value={searchQuery}
              onChange={handleSearch}
              style={{
                flexGrow: 1,
                border: "none",
                outline: "none",
                fontSize: 15,
                marginLeft: 8,
              }}
            />
            <span
              style={{
                fontSize: 18,
                cursor: "pointer",
                position: "relative",
              }}
              onClick={handleVoiceSearch}
            >
              🎙️
              {listening && (
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    left: "-6px",
                    width: 30,
                    height: 30,
                    border: "2px solid #2e7d32",
                    borderRadius: "50%",
                    animation: "wave 1s infinite",
                  }}
                ></span>
              )}
            </span>
          </div>

          {suggestions.length > 0 && (
            <ul
              style={{
                position: "absolute",
                top: "40px",
                left: 0,
                right: 0,
                background: "#fff",
                border: "1px solid #ccc",
                borderRadius: "8px",
                maxHeight: "180px",
                overflowY: "auto",
                listStyle: "none",
                margin: 0,
                padding: "5px 0",
                zIndex: 99,
              }}
            >
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  style={{ padding: "8px 12px", cursor: "pointer" }}
                  onClick={() => {
                    setSearchQuery(s);
                    setSuggestions([]);
                  }}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Veg Toggle */}
        <div
          style={{
            marginTop: "8px",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ fontSize: 13, fontWeight: "600" }}>
            {vegMode ? "VEG MODE" : "NON-VEG MODE"}
          </span>
          <label className="switch">
            <input
              type="checkbox"
              checked={vegMode}
              onChange={() => setVegMode(!vegMode)}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>

      {/* ================= BANNER CAROUSEL ================= */}
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          margin: "20px auto",
          borderRadius: "28px",
          overflow: "hidden",
          boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
        }}
      >
        <Carousel
          showThumbs={false}
          infiniteLoop
          autoPlay
          interval={2500}
          showStatus={false}
          emulateTouch
        >
          <div>
            <img src="/images/one.jpg" alt="Offer 1" className="carousel-img" />
          </div>
          <div>
            <img src="/images/two.jpg" alt="Offer 2" className="carousel-img" />
          </div>
          <div>
            <img src="/images/four.jpg" alt="Offer 3" className="carousel-img" />
          </div>
        </Carousel>
      </div>

      {/* ================= CATEGORIES ================= */}
      <h2 style={{ margin: "20px", fontSize: 22 }}>🍴 Categories</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 30,
        }}
      >
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="hover-card"
            style={{
              textAlign: "center",
              width: 120,
              cursor: "pointer",
              padding: 10,
              border: "1px solid #eee",
              borderRadius: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            <img
              src={cat.img}
              alt={cat.name}
              style={{
                width: 80,
                height: 80,
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
            <p style={{ marginTop: 8, fontWeight: 600 }}>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* ================= POPULAR RESTAURANTS ================= */}
      <h2 style={{ margin: "20px", fontSize: 22 }}>🏬 Popular Restaurants</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 30,
        }}
      >
        {restaurants.map((rest, idx) => (
          <div
            key={idx}
            className="hover-card"
            style={{
              width: 280,
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              background: "#fff",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            <img
              src={rest.img}
              alt={rest.name}
              style={{ width: "100%", height: 160, objectFit: "contain" }}
            />
            <div style={{ padding: 12 }}>
              <h3>{rest.name}</h3>
              <p>
                ⭐ {rest.rating} | ⏱️ {rest.time}
              </p>
              <p style={{ color: "#555" }}>{rest.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= DEALS ================= */}
      <h2 style={{ margin: "20px", fontSize: 22 }}>💸 Deals & Offers</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 30,
        }}
      >
        {deals.map((deal, idx) => (
          <div
            key={idx}
            className="hover-card"
            style={{
              width: 300,
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              background: "#fff",
              textAlign: "center",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            <img
              src={deal.img}
              alt={deal.text}
              style={{ width: "100%", height: 150, objectFit: "contain" }}
            />
            <p style={{ padding: 10, fontWeight: 600 }}>{deal.text}</p>
          </div>
        ))}
      </div>

      {/* ================= TRENDING ================= */}
      <h2 style={{ margin: "20px", fontSize: 22 }}>🔥 Trending Dishes</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 40,
        }}
      >
        {trending.map((dish, idx) => (
          <div
            key={idx}
            className="hover-card"
            style={{
              width: 220,
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              background: "#fff",
              textAlign: "center",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            <img
              src={dish.img}
              alt={dish.name}
              style={{ width: "100%", height: 150, objectFit: "contain" }}
            />
            <p style={{ padding: 10, fontWeight: 600 }}>{dish.name}</p>
          </div>
        ))}
      </div>

      {/* ================= FOOTER ================= */}
      <footer
        style={{
          background: "#111",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <p>© 2025 cravingly | Built with ❤️ by Husna.</p>
        <p>
          📧 Contact: support@cravingsby.com | 🌐 Privacy Policy | 📲 Follow us
          on social media
        </p>
      </footer>

      {/* ================= EXTRA CSS ================= */}
      <style>
        {`
          .carousel .slide img.carousel-img {
            width: 100%;
            height: 350px;
            object-fit: contain;
            background: #000;
          }
          .hover-card:hover {
            transform: scale(1.08);
            box-shadow: 0 8px 18px rgba(0,0,0,0.25);
          }
          /* Veg/NonVeg Toggle Switch */
          .switch {
            position: relative;
            display: inline-block;
            width: 40px;
            height: 20px;
          }
          .switch input { display: none; }
          .slider {
            position: absolute;
            cursor: pointer;
            top: 0; left: 0; right: 0; bottom: 0;
            background-color: #ccc;
            transition: 0.4s;
            border-radius: 20px;
          }
          .slider:before {
            position: absolute;
            content: "";
            height: 14px; width: 14px;
            left: 3px; bottom: 3px;
            background-color: white;
            transition: 0.4s;
            border-radius: 50%;
          }
          input:checked + .slider {
            background-color: #4caf50;
          }
          input:checked + .slider:before {
            transform: translateX(20px);
          }
          @keyframes wave {
            0% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.3); opacity: 0.4; }
            100% { transform: scale(1); opacity: 0.7; }
          }
        `}
      </style>
    </div>
  );
}

export default Home;
