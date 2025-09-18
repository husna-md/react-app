


// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "./Store";
// import { toast } from "react-toastify"; // ✅ Import toast

// function SoftDrinks() {
//   const softdrinks = useSelector((state) => state.ps.SoftDrinks);
//   let dispatch = useDispatch();

//   // ✅ Pagination States
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   // ✅ Pagination Logic
//   const totalPages = Math.ceil(softdrinks.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentItems = softdrinks.slice(startIndex, endIndex);

//   const handlePrev = () => {
//     if (currentPage > 1) setCurrentPage(currentPage - 1);
//   };

//   const handleNext = () => {
//     if (currentPage < totalPages) setCurrentPage(currentPage + 1);
//   };

//   return (
//     <div
//       style={{
//         padding: "30px",
//         background: "#f8f9fa",
//         minHeight: "100vh",
//         fontFamily: "Arial, sans-serif",
//       }}
//     >
//       {/* ✅ Title */}
//       <h2
//         style={{
//           textAlign: "center",
//           fontSize: "2rem",
//           marginBottom: "30px",
//           color: "black", // 🔥 Changed to black
//         }}
//       >
//         🥤 Soft Drinks
//       </h2>

//       {/* ✅ Grid Layout */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//           gap: "25px",
//           justifyContent: "center",
//           padding: "10px",
//         }}
//       >
//         {currentItems.map((product) => (
//           <div
//             key={product.id}
//             style={{
//               background: "#fff",
//               borderRadius: "15px",
//               padding: "20px",
//               boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
//               textAlign: "center",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-8px)";
//               e.currentTarget.style.boxShadow =
//                 "0 8px 20px rgba(0,0,0,0.25)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "none";
//               e.currentTarget.style.boxShadow =
//                 "0 4px 10px rgba(0,0,0,0.15)";
//             }}
//           >
//             {/* ✅ Product Image */}
//             <img
//               src={product.imgurl}
//               alt={product.name}
//               style={{
//                 width: "120px",
//                 height: "120px",
//                 objectFit: "contain",
//                 borderRadius: "12px",
//                 marginBottom: "15px",
//               }}
//             />

//             {/* ✅ Name */}
//             <h3 style={{ marginBottom: "8px", fontSize: "1.2rem" }}>
//               {product.name}
//             </h3>

//             {/* ✅ Price (Black now) */}
//             <p
//               style={{
//                 fontSize: "1.1rem",
//                 color: "black", // 🔥 Changed to black
//                 fontWeight: "bold",
//                 margin: "8px 0",
//               }}
//             >
//               ₹{product.price}
//             </p>

//             {/* ✅ Add to Cart Button (Black) */}
//             <button
//               onClick={() => {
//                 dispatch(addToCart(product));
//                 toast.success(`${product.name} added to cart! 🛒`);
//               }}
//               style={{
//                 background: "black", // 🔥 Changed to black
//                 border: "none",
//                 padding: "10px 15px",
//                 color: "white",
//                 fontSize: "0.9rem",
//                 borderRadius: "8px",
//                 cursor: "pointer",
//                 transition: "background 0.3s ease",
//               }}
//               onMouseEnter={(e) =>
//                 (e.currentTarget.style.background = "#333") // dark grey hover
//               }
//               onMouseLeave={(e) =>
//                 (e.currentTarget.style.background = "black")
//               }
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ✅ Pagination Controls */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           marginTop: "25px",
//           gap: "10px",
//         }}
//       >
//         {/* Previous */}
//         <button
//           onClick={handlePrev}
//           disabled={currentPage === 1}
//           style={{
//             padding: "8px 15px",
//             border: "none",
//             borderRadius: "6px",
//             cursor: currentPage === 1 ? "not-allowed" : "pointer",
//             background: currentPage === 1 ? "#ccc" : "black", // 🔥 Black button
//             color: "white",
//           }}
//         >
//           ⬅ Previous
//         </button>

//         {/* Page Numbers */}
//         {Array.from({ length: totalPages }, (_, index) => (
//           <button
//             key={index + 1}
//             onClick={() => setCurrentPage(index + 1)}
//             style={{
//               padding: "8px 12px",
//               border: "none",
//               borderRadius: "50%",
//               background: currentPage === index + 1 ? "black" : "#e0e0e0", // 🔥 Black for active
//               color: currentPage === index + 1 ? "white" : "black",
//               cursor: "pointer",
//               fontWeight: currentPage === index + 1 ? "bold" : "normal",
//             }}
//           >
//             {index + 1}
//           </button>
//         ))}

//         {/* Next */}
//         <button
//           onClick={handleNext}
//           disabled={currentPage === totalPages}
//           style={{
//             padding: "8px 15px",
//             border: "none",
//             borderRadius: "6px",
//             cursor: currentPage === totalPages ? "not-allowed" : "pointer",
//             background: currentPage === totalPages ? "#ccc" : "black", // 🔥 Black button
//             color: "white",
//           }}
//         >
//           Next ➡
//         </button>
//       </div>
//     </div>
//   );
// }

// export default SoftDrinks;


import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./Store";
import { toast } from "react-toastify";

function SoftDrinks() {
  const softdrinks = useSelector((state) => state.ps.SoftDrinks) || [];
  const dispatch = useDispatch();

  // ✅ UI States
  const [activeCategory, setActiveCategory] = useState("All");
  const [filter, setFilter] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  // ✅ Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // ✅ Categories
  const categories = ["All", "Cold Drinks", "Energy Drinks", "Juice"];

  // ✅ Filter & Sort Logic
  let filteredItems = softdrinks;

  if (activeCategory !== "All") {
    filteredItems = filteredItems.filter(
      (item) => item.category === activeCategory
    );
  }

  if (filter === "Bestseller") {
    filteredItems = filteredItems.filter((item) => item.bestseller);
  } else if (filter === "Rating") {
    filteredItems = filteredItems.filter((item) => item.rating >= 4);
  }

  if (sortOption === "lowToHigh") {
    filteredItems = [...filteredItems].sort((a, b) => a.price - b.price);
  } else if (sortOption === "highToLow") {
    filteredItems = [...filteredItems].sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    filteredItems = [...filteredItems].sort((a, b) => b.rating - a.rating);
  }

  // ✅ Pagination Logic
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  // ✅ Add to Cart handler
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart 🛒`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  return (
    <div style={{ padding: "20px", minHeight: "100vh", background: "#f8f9fa" }}>
      {/* ✅ Header */}
      <h2 style={{ textAlign: "center", marginBottom: "15px", color: "black" }}>
        🥤 Soft Drinks
      </h2>

      {/* ✅ Category Chips */}
      <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "10px 0" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: activeCategory === cat ? "1px solid black" : "1px solid #ccc",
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
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", padding: "10px 0" }}>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "6px", borderRadius: "6px" }}
        >
          <option value="All">All Items</option>
          <option value="Bestseller">🔥 Bestsellers</option>
          <option value="Rating">⭐ 4+ Rating</option>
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
          padding: "10px 0",
        }}
      >
        {currentItems.map((product) => (
          <div
            key={product.id}
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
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

            <img
              src={product.imgurl}
              alt={product.name}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "contain",
                borderRadius: "12px",
                marginBottom: "10px",
              }}
            />

            <h3>{product.name}</h3>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem", color: "black" }}>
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

      {/* ✅ Pagination Controls */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
            background: currentPage === 1 ? "#ccc" : "#28a745",
            color: "white",
          }}
        >
          ⬅ Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              padding: "8px 12px",
              borderRadius: "50%",
              border: "none",
              background: currentPage === i + 1 ? "#28a745" : "#e0e0e0",
              color: currentPage === i + 1 ? "white" : "black",
              cursor: "pointer",
              fontWeight: currentPage === i + 1 ? "bold" : "normal",
            }}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            background: currentPage === totalPages ? "#ccc" : "#28a745",
            color: "white",
          }}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default SoftDrinks;
