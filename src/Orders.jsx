// import React from 'react'
// import { useSelector } from 'react-redux';

// function Orders() {
//   let orderItems=useSelector((globalState)=>globalState.orders);
//   let finalData=orderItems.map((purchase,index) =>(
//     <li key={index}>
//       <p>Date:{purchase.date}</p>
//       <p>Total Amount:₹{purchase.totalPrice.toFixed(2)}</p>
//       <ul>
//         {purchase.items.map((item,itemIndex) =>(
//           <li key={itemIndex}>
//             {item.name}-₹{item.price}*{item.quantity}
//           </li>
//         ))}
//       </ul>
//     </li>
//   ))
//   return (
//     <>
//     <h2> 📦 your Orders </h2>
//     <ul>{finalData}</ul>
//     {orderItems.length === 0 && <p>No orders placed yet.</p>}
//     </>
//   )
// }

// export default Orders;


// import React from 'react';
// import { useSelector } from 'react-redux';

// function Orders() {
//   let orderItems = useSelector((globalState) => globalState.orders);

//   let finalData = orderItems.map((purchase, index) => (
//     <li key={index} style={{ 
//       border: "1px solid #ccc", 
//       borderRadius: "12px", 
//       padding: "16px", 
//       margin: "12px 0", 
//       listStyle: "none",
//       background: "#f9f9f9"
//     }}>
//       <p><strong>Date:</strong> {purchase.date}</p>
//       <p><strong>Total Amount:</strong> ₹{purchase.totalPrice.toFixed(2)}</p>

//       <ul style={{ paddingLeft: "20px" }}>
//         {purchase.items.map((item, itemIndex) => (
//           <li key={itemIndex} style={{ 
//             display: "flex", 
//             alignItems: "center", 
//             gap: "12px", 
//             marginBottom: "8px" 
//           }}>
//             {/* Show product image */}
//             <img 
//               src={item.imgurl} 
//               alt={item.name} 
//               style={{ 
//                 width: "60px", 
//                 height: "60px", 
//                 objectFit: "cover", 
//                 borderRadius: "8px" 
//               }} 
//             />
            
//             {/* Product details */}
//             <span>
//               {item.name} - ₹{item.price} × {item.quantity}
//             </span>
//           </li>
//         ))}
//       </ul>
//     </li>
//   ));

//   return (
//     <>
//       <h2>📦 Your Orders</h2>
//       <ul style={{ padding: 0 }}>{finalData}</ul>
//       {orderItems.length === 0 && <p>No orders placed yet.</p>}
//     </>
//   );
// }

// export default Orders;


// import React, { useEffect } from "react";
// import { useSelector } from "react-redux";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function Orders() {
//   let orderItems = useSelector((globalState) => globalState.orders);

//   // 🔔 Toast notifications
//   useEffect(() => {
//     if (orderItems.length === 0) {
//       toast.info("No orders placed yet ❌", { position: "top-center" });
//     } else {
//       toast.success("Orders loaded successfully 🎉", { position: "top-center" });
//     }
//   }, [orderItems]);

//   let finalData = orderItems.map((purchase, index) => (
//     <li
//       key={index}
//       style={{
//         border: "1px solid #ccc",
//         borderRadius: "12px",
//         padding: "16px",
//         margin: "12px 0",
//         listStyle: "none",
//         background: "#f9f9f9",
//       }}
//     >
//       <p>
//         <strong>Date:</strong> {purchase.date}
//       </p>
//       <p>
//         <strong>Total Amount:</strong> ₹{purchase.totalPrice.toFixed(2)}
//       </p>

//       <ul style={{ paddingLeft: "20px" }}>
//         {purchase.items.map((item, itemIndex) => (
//           <li
//             key={itemIndex}
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: "12px",
//               marginBottom: "8px",
//             }}
//           >
//             {/* Show product image */}
//             <img
//               src={item.imgurl}
//               alt={item.name}
//               style={{
//                 width: "60px",
//                 height: "60px",
//                 objectFit: "cover",
//                 borderRadius: "8px",
//               }}
//             />

//             {/* Product details */}
//             <span>
//               {item.name} - ₹{item.price} × {item.quantity}
//             </span>
//           </li>
//         ))}
//       </ul>
//     </li>
//   ));

//   return (
//     <>
//       <h2>📦 Your Orders</h2>
//       <ul style={{ padding: 0 }}>{finalData}</ul>
//       {orderItems.length === 0 && <p>No orders placed yet.</p>}
//       {/* 🔔 Toast container */}
//       <ToastContainer />
//     </>
//   );
// }

// export default Orders;


import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2"; // ✅ import SweetAlert2

function Orders() {
  let orderItems = useSelector((globalState) => globalState.orders);

  // 🔔 Toast + SweetAlert notifications
  useEffect(() => {
    if (orderItems.length === 0) {
      // Toast
      toast.info("No orders placed yet ❌", { position: "top-center" });

      // SweetAlert
      Swal.fire({
        icon: "info",
        title: "No Orders",
        text: "You haven’t placed any orders yet ❌",
        timer: 2000,
        showConfirmButton: false,
      });

    } else {
      // Toast
      toast.success("Orders loaded successfully 🎉", { position: "top-center" });

      // SweetAlert
      Swal.fire({
        icon: "success",
        title: "Orders Loaded 🎉",
        text: "Your orders have been fetched successfully",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  }, [orderItems]);

  let finalData = orderItems.map((purchase, index) => (
    <li
      key={index}
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        padding: "16px",
        margin: "12px 0",
        listStyle: "none",
        background: "#f9f9f9",
      }}
    >
      <p>
        <strong>Date:</strong> {purchase.date}
      </p>
      <p>
        <strong>Total Amount:</strong> ₹{purchase.totalPrice.toFixed(2)}
      </p>

      <ul style={{ paddingLeft: "20px" }}>
        {purchase.items.map((item, itemIndex) => (
          <li
            key={itemIndex}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "8px",
            }}
          >
            {/* Show product image */}
            <img
              src={item.imgurl}
              alt={item.name}
              style={{
                width: "60px",
                height: "60px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            {/* Product details */}
            <span>
              {item.name} - ₹{item.price} × {item.quantity}
            </span>
          </li>
        ))}
      </ul>
    </li>
  ));

  return (
    <>
      <h2>📦 Your Orders</h2>
      <ul style={{ padding: 0 }}>{finalData}</ul>
      {orderItems.length === 0 && <p>No orders placed yet.</p>}
      {/* 🔔 Toast container */}
      <ToastContainer />
    </>
  );
}

export default Orders;
