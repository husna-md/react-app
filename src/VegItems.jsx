
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "./Store";
// import { toast } from "react-toastify"; // ✅ import toast

// function VegItems() {
//   const vegItems = useSelector((state) => state.ps.Veg) || [];
//   const dispatch = useDispatch();

//   // ✅ Pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 3;

//   // ✅ Calculate indexes
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentItems = vegItems.slice(startIndex, endIndex);

//   // ✅ Total pages
//   const totalPages = Math.ceil(vegItems.length / itemsPerPage);

//   // ✅ Handlers
//   const handleNext = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage(currentPage + 1);
//     }
//   };
//   const handlePrev = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   // ✅ Add to Cart handler with toast
//   const handleAddToCart = (product) => {
//     dispatch(addToCart(product));
//     toast.success(`${product.name} added to cart 🛒`, {
//       position: "top-center",
//       autoClose: 2000,
//     });
//   };

//   // ✅ Inline Styles (now all black theme)
//   const styles = {
//     page: {
//       padding: "30px",
//       textAlign: "center",
//       background: "#f8f9fa",
//       minHeight: "100vh",
//       fontFamily: "Arial, sans-serif",
//     },
//     title: {
//       fontSize: "2rem",
//       marginBottom: "20px",
//       color: "black", // 🔥 title in black
//     },
//     grid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//       gap: "20px",
//       padding: "10px",
//     },
//     card: {
//       background: "#fff",
//       borderRadius: "15px",
//       padding: "20px",
//       boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
//       transition: "transform 0.3s ease, boxShadow 0.3s ease",
//       cursor: "pointer",
//       textAlign: "center",
//     },
//     cardHover: {
//       transform: "translateY(-8px)",
//       boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
//     },
//     img: {
//       width: "120px",
//       height: "120px",
//       objectFit: "cover",
//       borderRadius: "12px",
//       margin: "0 auto 15px",
//       display: "block",
//     },
//     price: {
//       fontSize: "1.1rem",
//       color: "black", // 🔥 price in black
//       fontWeight: "bold",
//       margin: "8px 0",
//     },
//     button: {
//       background: "black", // 🔥 button black
//       border: "none",
//       padding: "10px 15px",
//       color: "white",
//       fontSize: "0.9rem",
//       borderRadius: "8px",
//       cursor: "pointer",
//       transition: "background 0.3s ease",
//     },
//     buttonHover: {
//       background: "#333", // 🔥 darker black on hover
//     },
//     pagination: {
//       marginTop: "20px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       gap: "8px",
//     },
//     pageBtn: {
//       padding: "8px 14px",
//       border: "none",
//       borderRadius: "6px",
//       background: "black", // 🔥 pagination buttons black
//       color: "white",
//       cursor: "pointer",
//     },
//     pageBtnDisabled: {
//       background: "#9e9e9e",
//       cursor: "not-allowed",
//     },
//     numberBtn: {
//       padding: "6px 12px",
//       border: "1px solid black", // 🔥 border black
//       borderRadius: "6px",
//       background: "#fff",
//       color: "black", // 🔥 text black
//       cursor: "pointer",
//     },
//     numberBtnActive: {
//       background: "black", // 🔥 active page black
//       color: "#fff",
//       fontWeight: "bold",
//     },
//   };

//   return (
//     <div style={styles.page}>
//       <h2 style={styles.title}>🥗 Veg Items</h2>

//       {/* ✅ Items Grid */}
//       <div style={styles.grid}>
//         {currentItems.map((product) => (
//           <div
//             key={product.id}
//             style={styles.card}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = styles.cardHover.transform;
//               e.currentTarget.style.boxShadow = styles.cardHover.boxShadow;
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "";
//               e.currentTarget.style.boxShadow = styles.card.boxShadow;
//             }}
//           >
//             <img src={product.imgurl} alt={product.name} style={styles.img} />
//             <h3>{product.name}</h3>
//             <p style={styles.price}>₹{product.price}</p>
//             <button
//               onClick={() => handleAddToCart(product)}
//               style={styles.button}
//               onMouseEnter={(e) =>
//                 (e.currentTarget.style.background =
//                   styles.buttonHover.background)
//               }
//               onMouseLeave={(e) =>
//                 (e.currentTarget.style.background = styles.button.background)
//               }
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Pagination Controls */}
//       <div style={styles.pagination}>
//         <button
//           onClick={handlePrev}
//           style={{
//             ...styles.pageBtn,
//             ...(currentPage === 1 ? styles.pageBtnDisabled : {}),
//           }}
//           disabled={currentPage === 1}
//         >
//           ⬅ Previous
//         </button>

//         {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//           <button
//             key={page}
//             onClick={() => setCurrentPage(page)}
//             style={{
//               ...styles.numberBtn,
//               ...(page === currentPage ? styles.numberBtnActive : {}),
//             }}
//           >
//             {page}
//           </button>
//         ))}

//         <button
//           onClick={handleNext}
//           style={{
//             ...styles.pageBtn,
//             ...(currentPage === totalPages ? styles.pageBtnDisabled : {}),
//           }}
//           disabled={currentPage === totalPages}
//         >
//           Next ➡
//         </button>
//       </div>
//     </div>
//   );
// }

// export default VegItems;


// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "./Store";
// import { toast } from "react-toastify";

// function VegItems() {
//   const vegItems = useSelector((state) => state.ps.Veg) || [];
//   const cart = useSelector((state) => state.ps.cart) || [];
//   const dispatch = useDispatch();

//   // ✅ Search & Filter States
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");

//   // ✅ Pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 4;

//   // ✅ Filtered items
//   const filteredItems = vegItems.filter((item) => {
//     const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
//     const matchesCategory =
//       category === "All" || item.category === category;
//     return matchesSearch && matchesCategory;
//   });

//   // ✅ Pagination logic
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentItems = filteredItems.slice(startIndex, endIndex);
//   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

//   // ✅ Add to Cart handler
//   const handleAddToCart = (product) => {
//     dispatch(addToCart(product));
//     toast.success(`${product.name} added to cart 🛒`, {
//       position: "top-center",
//       autoClose: 2000,
//     });
//   };

//   return (
//     <div style={styles.page}>
//       {/* 🔥 Restaurant Banner */}
//       <div style={styles.banner}>
//         <h2>🥗 Veg Paradise</h2>
//         <p>⏱ Delivery in 25 mins • 🎉 Flat 20% Off Today</p>
//       </div>

//       {/* 🔍 Search & Filter */}
//       <div style={styles.filterBar}>
//         <input
//           type="text"
//           placeholder="Search veg dishes..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           style={styles.search}
//         />
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           style={styles.select}
//         >
//           <option value="All">All</option>
//           <option value="South Indian">South Indian</option>
//           <option value="North Indian">North Indian</option>
//           <option value="Snacks">Snacks</option>
//           <option value="Rice">Rice</option>
//         </select>
//       </div>

//       {/* ✅ Items Grid */}
//       <div style={styles.grid}>
//         {currentItems.map((product) => (
//           <div key={product.id} style={styles.card}>
//             {/* Badge */}
//             {product.isBestseller && <span style={styles.badge}>🔥 Bestseller</span>}
//             {product.offer && <span style={{ ...styles.badge, background: "green" }}>{product.offer}</span>}

//             {/* Image */}
//             <img src={product.imgurl} alt={product.name} style={styles.img} />

//             {/* Veg Symbol */}
//             <div style={styles.vegSymbol}></div>

//             {/* Title */}
//             <h3>{product.name}</h3>

//             {/* Price + Rating */}
//             <p style={styles.price}>₹{product.price}</p>
//             <p style={styles.rating}>⭐ {product.rating} ({product.reviews} reviews)</p>

//             {/* Button */}
//             <button
//               onClick={() => handleAddToCart(product)}
//               style={styles.button}
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Pagination Controls */}
//       <div style={styles.pagination}>
//         <button
//           onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
//           style={styles.pageBtn}
//           disabled={currentPage === 1}
//         >
//           ⬅ Prev
//         </button>

//         {Array.from({ length: totalPages }, (_, i) => (
//           <button
//             key={i}
//             onClick={() => setCurrentPage(i + 1)}
//             style={{
//               ...styles.pageBtn,
//               background: i + 1 === currentPage ? "black" : "#eee",
//               color: i + 1 === currentPage ? "white" : "black",
//             }}
//           >
//             {i + 1}
//           </button>
//         ))}

//         <button
//           onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
//           style={styles.pageBtn}
//           disabled={currentPage === totalPages}
//         >
//           Next ➡
//         </button>
//       </div>

//       {/* 🛒 Floating Cart */}
//       {cart.length > 0 && (
//         <div style={styles.cartFloating}>
//           🛒 {cart.length} Items | ₹
//           {cart.reduce((sum, item) => sum + item.price, 0)}
//         </div>
//       )}
//     </div>
//   );
// }

// const styles = {
//   page: {
//     padding: "20px",
//     background: "#f8f9fa",
//     minHeight: "100vh",
//     fontFamily: "Arial, sans-serif",
//   },
//   banner: {
//     background: "#fff",
//     padding: "15px",
//     borderRadius: "12px",
//     marginBottom: "20px",
//     textAlign: "center",
//     boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
//   },
//   filterBar: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "20px",
//   },
//   search: {
//     flex: 1,
//     padding: "10px",
//     borderRadius: "8px",
//     border: "1px solid #ccc",
//     marginRight: "10px",
//   },
//   select: {
//     padding: "10px",
//     borderRadius: "8px",
//     border: "1px solid #ccc",
//   },
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//     gap: "20px",
//   },
//   card: {
//     background: "#fff",
//     borderRadius: "15px",
//     padding: "15px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//     textAlign: "center",
//     position: "relative",
//   },
//   img: {
//     width: "120px",
//     height: "120px",
//     objectFit: "cover",
//     borderRadius: "12px",
//     marginBottom: "10px",
//   },
//   vegSymbol: {
//     width: "15px",
//     height: "15px",
//     border: "2px solid green",
//     borderRadius: "3px",
//     position: "absolute",
//     top: "10px",
//     left: "10px",
//     background: "green",
//   },
//   price: {
//     fontWeight: "bold",
//     color: "black",
//     margin: "5px 0",
//   },
//   rating: {
//     fontSize: "0.9rem",
//     color: "gray",
//     marginBottom: "10px",
//   },
//   button: {
//     background: "black",
//     color: "white",
//     padding: "8px 12px",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer",
//   },
//   badge: {
//     position: "absolute",
//     top: "10px",
//     right: "10px",
//     background: "orange",
//     color: "white",
//     padding: "3px 6px",
//     borderRadius: "6px",
//     fontSize: "0.8rem",
//   },
//   pagination: {
//     display: "flex",
//     justifyContent: "center",
//     gap: "8px",
//     marginTop: "20px",
//   },
//   pageBtn: {
//     padding: "6px 12px",
//     borderRadius: "6px",
//     border: "1px solid #ccc",
//     cursor: "pointer",
//   },
//   cartFloating: {
//     position: "fixed",
//     bottom: "20px",
//     right: "20px",
//     background: "black",
//     color: "white",
//     padding: "12px 18px",
//     borderRadius: "30px",
//     fontWeight: "bold",
//     boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//   },
// };

// export default VegItems;

// // src/components/VegItems.jsx
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "./Store";
// import { toast } from "react-toastify";

// function VegItems() {
//   const vegItems = useSelector((state) => state.ps.Veg) || [];
//   const dispatch = useDispatch();

//   // ✅ UI States
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [filter, setFilter] = useState("All");
//   const [sortOption, setSortOption] = useState("default");

//   // ✅ Categories
//   const categories = ["All", "South Indian", "North Indian", "Rice", "Snacks"];

//   // ✅ Filter & Sort Logic
//   let filteredItems = vegItems;

//   if (activeCategory !== "All") {
//     filteredItems = filteredItems.filter(
//       (item) => item.category === activeCategory
//     );
//   }

//   if (filter === "Bestseller") {
//     filteredItems = filteredItems.filter((item) => item.bestseller);
//   } else if (filter === "Rating") {
//     filteredItems = filteredItems.filter((item) => item.rating >= 4);
//   } else if (filter === "LowPrice") {
//     filteredItems = filteredItems.filter((item) => item.price <= 300);
//   }

//   if (sortOption === "lowToHigh") {
//     filteredItems = [...filteredItems].sort((a, b) => a.price - b.price);
//   } else if (sortOption === "highToLow") {
//     filteredItems = [...filteredItems].sort((a, b) => b.price - a.price);
//   } else if (sortOption === "rating") {
//     filteredItems = [...filteredItems].sort((a, b) => b.rating - a.rating);
//   }

//   // ✅ Add to Cart handler
//   const handleAddToCart = (product) => {
//     dispatch(addToCart(product));
//     toast.success(`${product.name} added to cart 🛒`, {
//       position: "top-center",
//       autoClose: 2000,
//     });
//   };

//   return (
//     <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>
//       {/* ✅ Header */}
//       <div style={{ padding: "20px", textAlign: "center" }}>
//         <h2 style={{ fontSize: "2rem", marginBottom: "10px", color: "black" }}>
//           🥗 Veg Items
//         </h2>
//         <p style={{ color: "#555" }}>Choose from South Indian, North Indian, Rice & more</p>
//       </div>

//       {/* ✅ Category Chips */}
//       <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "10px 20px" }}>
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setActiveCategory(cat)}
//             style={{
//               padding: "8px 16px",
//               borderRadius: "20px",
//               border: "1px solid black",
//               background: activeCategory === cat ? "black" : "#fff",
//               color: activeCategory === cat ? "#fff" : "black",
//               cursor: "pointer",
//               whiteSpace: "nowrap",
//             }}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* ✅ Filters & Sorting */}
//       <div style={{ display: "flex", justifyContent: "center", gap: "20px", padding: "15px" }}>
//         <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: "6px", borderRadius: "6px" }}>
//           <option value="All">All Items</option>
//           <option value="Bestseller">🔥 Bestsellers</option>
//           <option value="Rating">⭐ 4+ Rating</option>
//           <option value="LowPrice">💸 Under ₹300</option>
//         </select>

//         <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} style={{ padding: "6px", borderRadius: "6px" }}>
//           <option value="default">Sort By</option>
//           <option value="lowToHigh">Price: Low to High</option>
//           <option value="highToLow">Price: High to Low</option>
//           <option value="rating">Top Rated</option>
//         </select>
//       </div>

//       {/* ✅ Items Grid */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//           gap: "20px",
//           padding: "20px",
//         }}
//       >
//         {filteredItems.map((product) => (
//           <div
//             key={product.id}
//             style={{
//               background: "#fff",
//               borderRadius: "15px",
//               padding: "15px",
//               boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
//               textAlign: "center",
//               position: "relative",
//             }}
//           >
//             {/* ✅ Badges */}
//             {product.bestseller && (
//               <span
//                 style={{
//                   position: "absolute",
//                   top: 10,
//                   left: 10,
//                   background: "orange",
//                   color: "#fff",
//                   fontSize: "0.8rem",
//                   padding: "3px 8px",
//                   borderRadius: "6px",
//                 }}
//               >
//                 🔥 Bestseller
//               </span>
//             )}
//             {product.spicy && (
//               <span
//                 style={{
//                   position: "absolute",
//                   top: 10,
//                   right: 10,
//                   background: "red",
//                   color: "#fff",
//                   fontSize: "0.8rem",
//                   padding: "3px 8px",
//                   borderRadius: "6px",
//                 }}
//               >
//                 🌶️ Spicy
//               </span>
//             )}

//             <img
//               src={product.imgurl}
//               alt={product.name}
//               style={{
//                 width: "120px",
//                 height: "120px",
//                 objectFit: "cover",
//                 borderRadius: "12px",
//                 marginBottom: "10px",
//               }}
//             />
//             <h3>{product.name}</h3>
//             <p style={{ fontSize: "1.1rem", fontWeight: "bold", color: "black" }}>
//               ₹{product.price}
//             </p>
//             <p style={{ fontSize: "0.9rem", color: "#555" }}>⭐ {product.rating} | ⏱️ {product.time} mins</p>

//             <button
//               onClick={() => handleAddToCart(product)}
//               style={{
//                 marginTop: "10px",
//                 background: "black",
//                 color: "white",
//                 border: "none",
//                 padding: "10px 15px",
//                 borderRadius: "8px",
//                 cursor: "pointer",
//               }}
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Promo Banner */}
//       <div
//         style={{
//           margin: "20px auto",
//           padding: "20px",
//           textAlign: "center",
//           background: "linear-gradient(90deg, #ff9a9e, #fad0c4)",
//           borderRadius: "12px",
//           maxWidth: "600px",
//         }}
//       >
//         🥳 Special Offer: Get South Indian Thali @ ₹199 Today Only!
//       </div>

//       {/* ✅ Floating Cart Button */}
//       <button
//         style={{
//           position: "fixed",
//           bottom: "20px",
//           right: "20px",
//           background: "black",
//           color: "white",
//           borderRadius: "50%",
//           width: "60px",
//           height: "60px",
//           border: "none",
//           fontSize: "1.5rem",
//           cursor: "pointer",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
//         }}
//         onClick={() => toast.info("Go to Cart 🛒")}
//       >
//         🛒
//       </button>
//     </div>
//   );
// }

// export default VegItems;

// src/components/VegItems.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./Store";
import { toast } from "react-toastify";

function VegItems() {
  const vegItems = useSelector((state) => state.ps.Veg) || [];
  const dispatch = useDispatch();

  // ✅ UI States
  const [activeCategory, setActiveCategory] = useState("All");
  const [filter, setFilter] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  // ✅ Categories
  const categories = ["All", "South Indian", "North Indian", "Rice", "Snacks"];

  // ✅ Filter & Sort Logic
  let filteredItems = vegItems;

  if (activeCategory !== "All") {
    filteredItems = filteredItems.filter(
      (item) => item.category === activeCategory
    );
  }

  if (filter === "Bestseller") {
    filteredItems = filteredItems.filter((item) => item.bestseller);
  } else if (filter === "Rating") {
    filteredItems = filteredItems.filter((item) => item.rating >= 4);
  } else if (filter === "LowPrice") {
    filteredItems = filteredItems.filter((item) => item.price <= 300);
  }

  if (sortOption === "lowToHigh") {
    filteredItems = [...filteredItems].sort((a, b) => a.price - b.price);
  } else if (sortOption === "highToLow") {
    filteredItems = [...filteredItems].sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    filteredItems = [...filteredItems].sort((a, b) => b.rating - a.rating);
  }

  // ✅ Add to Cart handler
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart 🛒`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      {/* ✅ Header */}
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "10px", color: "black" }}>
          🥗 Veg Items
        </h2>
        <p style={{ color: "#555" }}>
          Choose from South Indian, North Indian, Rice & more
        </p>
      </div>

      {/* ✅ Category Chips */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          overflowX: "auto",
          padding: "10px 20px",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "1px solid black",
              background: activeCategory === cat ? "black" : "#fff",
              color: activeCategory === cat ? "#fff" : "black",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ✅ Filters & Sorting */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          padding: "15px",
        }}
      >
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "6px", borderRadius: "6px" }}
        >
          <option value="All">All Items</option>
          <option value="Bestseller">🔥 Bestsellers</option>
          <option value="Rating">⭐ 4+ Rating</option>
          <option value="LowPrice">💸 Under ₹300</option>
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          style={{ padding: "6px", borderRadius: "6px" }}
        >
          <option value="default">Sort By</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* ✅ Items Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredItems.map((product) => (
          <div
            key={product.id}
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              textAlign: "center",
              position: "relative",
            }}
          >
            {/* ✅ Badges */}
            {product.bestseller && (
              <span
                style={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  background: "orange",
                  color: "#fff",
                  fontSize: "0.8rem",
                  padding: "3px 8px",
                  borderRadius: "6px",
                }}
              >
                🔥 Bestseller
              </span>
            )}
            {product.spicy && (
              <span
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  background: "red",
                  color: "#fff",
                  fontSize: "0.8rem",
                  padding: "3px 8px",
                  borderRadius: "6px",
                }}
              >
                🌶️ Spicy
              </span>
            )}

            <img
              src={product.imgurl}
              alt={product.name}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "cover",
                borderRadius: "12px",
                marginBottom: "10px",
              }}
            />
            <h3>{product.name}</h3>
            <p
              style={{
                fontSize: "1.1rem",
                fontWeight: "bold",
                color: "black",
              }}
            >
              ₹{product.price}
            </p>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>
              ⭐ {product.rating} | ⏱️ {product.time} mins
            </p>

            <button
              onClick={() => handleAddToCart(product)}
              style={{
                marginTop: "10px",
                background: "#28a745", // ✅ Green
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#218838")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#28a745")}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Promo Banner */}
      <div
        style={{
          margin: "20px auto",
          padding: "20px",
          textAlign: "center",
          background: "linear-gradient(90deg, #ff9a9e, #fad0c4)",
          borderRadius: "12px",
          maxWidth: "600px",
        }}
      >
        🥳 Special Offer: Get South Indian Thali @ ₹199 Today Only!
      </div>

 
    </div>
  );
}

export default VegItems;
