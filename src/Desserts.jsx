
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "./Store";
// import { toast } from "react-toastify";

// function Desserts() {
//   const desserts = useSelector((state) => state.ps.Desserts) || [];
//   const dispatch = useDispatch();

//   // ✅ UI States
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [filter, setFilter] = useState("All");
//   const [sortOption, setSortOption] = useState("default");

//   // ✅ Pagination States
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   // ✅ Categories
//   const categories = ["All", "Cakes", "Ice Cream", "Pastries"];

//   // ✅ Filter & Sort Logic
//   let filteredItems = desserts;

//   if (activeCategory !== "All") {
//     filteredItems = filteredItems.filter(
//       (item) => item.category === activeCategory
//     );
//   }

//   if (filter === "Bestseller") {
//     filteredItems = filteredItems.filter((item) => item.bestseller);
//   } else if (filter === "Rating") {
//     filteredItems = filteredItems.filter((item) => item.rating >= 4);
//   }

//   if (sortOption === "lowToHigh") {
//     filteredItems = [...filteredItems].sort((a, b) => a.price - b.price);
//   } else if (sortOption === "highToLow") {
//     filteredItems = [...filteredItems].sort((a, b) => b.price - a.price);
//   } else if (sortOption === "rating") {
//     filteredItems = [...filteredItems].sort((a, b) => b.rating - a.rating);
//   }

//   // ✅ Pagination Logic
//   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentItems = filteredItems.slice(startIndex, endIndex);

//   const handlePrev = () => {
//     if (currentPage > 1) setCurrentPage(currentPage - 1);
//   };

//   const handleNext = () => {
//     if (currentPage < totalPages) setCurrentPage(currentPage + 1);
//   };

//   // ✅ Add to Cart handler
//   const handleAddToCart = (product) => {
//     dispatch(addToCart(product));
//     toast.success(`${product.name} added to cart 🍰`, {
//       position: "top-center",
//       autoClose: 2000,
//     });
//   };

//   return (
//     <div style={{ padding: "20px", minHeight: "100vh", background: "#f8f9fa" }}>
//       {/* Header */}
//       <h2 style={{ textAlign: "center", marginBottom: "15px", color: "#000" }}>
//         🍨 Desserts
//       </h2>

//       {/* Category Chips */}
//       <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "10px 0" }}>
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setActiveCategory(cat)}
//             style={{
//               padding: "8px 16px",
//               borderRadius: "20px",
//               border: activeCategory === cat ? "1px solid #000" : "1px solid #ccc",
//               background: activeCategory === cat ? "#000" : "#fff",
//               color: activeCategory === cat ? "#fff" : "#000",
//               cursor: "pointer",
//               whiteSpace: "nowrap",
//             }}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Filters & Sorting */}
//       <div style={{ display: "flex", justifyContent: "center", gap: "20px", padding: "10px 0" }}>
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           style={{ padding: "6px", borderRadius: "6px" }}
//         >
//           <option value="All">All Items</option>
//           <option value="Bestseller">🔥 Bestsellers</option>
//           <option value="Rating">⭐ 4+ Rating</option>
//         </select>

//         <select
//           value={sortOption}
//           onChange={(e) => setSortOption(e.target.value)}
//           style={{ padding: "6px", borderRadius: "6px" }}
//         >
//           <option value="default">Sort By</option>
//           <option value="lowToHigh">Price: Low to High</option>
//           <option value="highToLow">Price: High to Low</option>
//           <option value="rating">Top Rated</option>
//         </select>
//       </div>

//       {/* Items Grid */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//           gap: "20px",
//           padding: "10px 0",
//         }}
//       >
//         {currentItems.map((product) => (
//           <div
//             key={product.id}
//             style={{
//               background: "#fff",
//               borderRadius: "15px",
//               padding: "15px",
//               textAlign: "center",
//               boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
//               position: "relative",
//             }}
//           >
//             {/* Badges */}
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
//             <p style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#000" }}>
//               ₹{product.price}
//             </p>
//             <p style={{ fontSize: "0.9rem", color: "#555" }}>
//               ⭐ {product.rating} | ⏱️ {product.time} mins
//             </p>

//             <button
//               onClick={() => handleAddToCart(product)}
//               style={{
//                 marginTop: "10px",
//                 background: "#000",
//                 color: "white",
//                 border: "none",
//                 padding: "10px 15px",
//                 borderRadius: "8px",
//                 cursor: "pointer",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.background = "#333")}
//               onMouseLeave={(e) => (e.currentTarget.style.background = "#000")}
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Pagination Controls */}
//       <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
//         <button
//           onClick={handlePrev}
//           disabled={currentPage === 1}
//           style={{
//             padding: "8px 12px",
//             borderRadius: "6px",
//             border: "none",
//             cursor: currentPage === 1 ? "not-allowed" : "pointer",
//             background: currentPage === 1 ? "#ccc" : "#000",
//             color: "white",
//           }}
//         >
//           ⬅ Previous
//         </button>

//         {Array.from({ length: totalPages }, (_, i) => (
//           <button
//             key={i + 1}
//             onClick={() => setCurrentPage(i + 1)}
//             style={{
//               padding: "8px 12px",
//               borderRadius: "50%",
//               border: "none",
//               background: currentPage === i + 1 ? "#000" : "#e0e0e0",
//               color: currentPage === i + 1 ? "white" : "black",
//               cursor: "pointer",
//               fontWeight: currentPage === i + 1 ? "bold" : "normal",
//             }}
//           >
//             {i + 1}
//           </button>
//         ))}

//         <button
//           onClick={handleNext}
//           disabled={currentPage === totalPages}
//           style={{
//             padding: "8px 12px",
//             borderRadius: "6px",
//             border: "none",
//             cursor: currentPage === totalPages ? "not-allowed" : "pointer",
//             background: currentPage === totalPages ? "#ccc" : "#000",
//             color: "white",
//           }}
//         >
//           Next ➡
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Desserts;


import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./Store";
import { toast } from "react-toastify";

function Desserts() {
  const desserts = useSelector((state) => state.ps.Desserts) || [];
  const dispatch = useDispatch();

  // ✅ UI States
  const [activeCategory, setActiveCategory] = useState("All");
  const [filter, setFilter] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  // ✅ Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // ✅ Categories
  const categories = ["All", "Cakes", "Ice Cream", "Pastries"];

  // ✅ Filter & Sort Logic
  let filteredItems = desserts;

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
    toast.success(`${product.name} added to cart 🍰`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  return (
    <div style={{ padding: "20px", minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Header */}
      <h2 style={{ textAlign: "center", marginBottom: "15px", color: "#000" }}>
        🍨 Desserts
      </h2>

      {/* Category Chips */}
      <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "10px 0" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: activeCategory === cat ? "1px solid #2e7d32" : "1px solid #ccc",
              background: activeCategory === cat ? "#2e7d32" : "#fff",
              color: activeCategory === cat ? "#fff" : "#000",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filters & Sorting */}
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

      {/* Items Grid */}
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
            {/* Badges */}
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
                objectFit: "cover",
                borderRadius: "12px",
                marginBottom: "10px",
              }}
            />

            <h3>{product.name}</h3>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#000" }}>
              ₹{product.price}
            </p>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>
              ⭐ {product.rating} | ⏱️ {product.time} mins
            </p>

            <button
              onClick={() => handleAddToCart(product)}
              style={{
                marginTop: "10px",
                background: "#2e7d32",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#1b5e20")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#2e7d32")}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
            background: currentPage === 1 ? "#ccc" : "#2e7d32",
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
              background: currentPage === i + 1 ? "#2e7d32" : "#e0e0e0",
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
            background: currentPage === totalPages ? "#ccc" : "#2e7d32",
            color: "white",
          }}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default Desserts;

