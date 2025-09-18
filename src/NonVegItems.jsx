

// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "./Store";
// import { toast } from "react-toastify"; // ✅ Import toast

// function NonVegItems() {
//   const nonvegItems = useSelector((state) => state.ps.NonVeg) || [];
//   const dispatch = useDispatch();

//   // ✅ Pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 3; // show 3 items per page

//   // ✅ Calculate indexes
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentItems = nonvegItems.slice(startIndex, endIndex);

//   // ✅ Total pages
//   const totalPages = Math.ceil(nonvegItems.length / itemsPerPage);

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

//   // ✅ Inline Styles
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
//       color: "#000", // 🔥 Heading in black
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
//       objectFit: "contain",
//       borderRadius: "12px",
//       margin: "0 auto 15px",
//       display: "block",
//     },
//     price: {
//       fontSize: "1.1rem",
//       color: "#000", // 🔥 Price in black
//       fontWeight: "bold",
//       margin: "8px 0",
//     },
//     button: {
//       background: "#000", // 🔥 Button in black
//       border: "none",
//       padding: "10px 15px",
//       color: "white",
//       fontSize: "0.9rem",
//       borderRadius: "8px",
//       cursor: "pointer",
//       transition: "background 0.3s ease",
//     },
//     buttonHover: {
//       background: "#333", // 🔥 Slightly lighter black on hover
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
//       background: "#000", // 🔥 Black
//       color: "white",
//       cursor: "pointer",
//     },
//     pageBtnDisabled: {
//       background: "#9e9e9e",
//       cursor: "not-allowed",
//     },
//     numberBtn: {
//       padding: "6px 12px",
//       border: "1px solid #000", // 🔥 Black border
//       borderRadius: "6px",
//       background: "#fff",
//       color: "#000", // 🔥 Black text
//       cursor: "pointer",
//     },
//     numberBtnActive: {
//       background: "#000", // 🔥 Black when active
//       color: "#fff",
//       fontWeight: "bold",
//     },
//   };

//   return (
//     <div style={styles.page}>
//       <h2 style={styles.title}>🍗 Non-Veg Items</h2>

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
//               onClick={() => {
//                 dispatch(addToCart(product));
//                 toast.success(`${product.name} added to cart! 🛒`);
//               }}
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
//         {/* Prev */}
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

//         {/* Number Buttons */}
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

//         {/* Next */}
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

// export default NonVegItems;


// src/components/NonVegItems.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./Store";
import { toast } from "react-toastify";

function NonVegItems() {
  const nonVegItems = useSelector((state) => state.ps.NonVeg) || [];
  const dispatch = useDispatch();

  // ✅ UI States
  const [activeCategory, setActiveCategory] = useState("All");
  const [filter, setFilter] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  // ✅ Non-Veg Categories
  const categories = ["All", "Chicken", "Mutton", "Seafood", "Egg"];

  // ✅ Filter Logic
  let filteredItems = nonVegItems;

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

  // ✅ Sort Logic
  if (sortOption === "lowToHigh") {
    filteredItems = [...filteredItems].sort((a, b) => a.price - b.price);
  } else if (sortOption === "highToLow") {
    filteredItems = [...filteredItems].sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    filteredItems = [...filteredItems].sort((a, b) => b.rating - a.rating);
  }

  // ✅ Best Sellers Section
  const bestSellers = filteredItems.filter((item) => item.bestseller);
  const otherItems = filteredItems.filter((item) => !item.bestseller);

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
          🍗 Non-Veg Items
        </h2>
        <p style={{ color: "#555" }}>
          Choose from Chicken, Mutton, Seafood, Egg & more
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

      {/* ✅ Best Sellers Section */}
      {bestSellers.length > 0 && (
        <div style={{ padding: "0 20px", marginBottom: "20px" }}>
          <h3 style={{ marginBottom: "10px" }}>🔥 Best Sellers</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            {bestSellers.map((product) => (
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
                    background: "#28a745",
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
        </div>
      )}

      {/* ✅ Other Items Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {otherItems.map((product) => (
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
                background: "#28a745",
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
        🥳 Special Offer: Get Chicken Biryani @ ₹249 Today Only!
      </div>

  
    </div>
  );
}

export default NonVegItems;
