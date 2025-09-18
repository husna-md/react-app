
// //src/Cart.jsx
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   decreaseQuantity,
//   increaseQuantity,
//   removeFromCart,
//   clearCart,
//   placeOrder
// } from "./Store"; 
// import confetti from "canvas-confetti";
// import "./Cart.css";

// import { toast } from "react-toastify"; 
// import Swal from "sweetalert2";   
// import { QRCodeCanvas } from "qrcode.react";   // ✅ QR Code

// function Cart() {
//   const cartItems = useSelector((state) => state.cart) || [];
//   const dispatch = useDispatch();

//   const [couponCode, setCouponCode] = useState("");
//   const [couponMessage, setCouponMessage] = useState("");
//   const [email, setEmail] = useState("");
//   const [buttonDiscount, setButtonDiscount] = useState(0);
//   const [showQR, setShowQR] = useState(null); // ✅ stores payment method

//   // Totals
//   const subtotal = cartItems.reduce(
//     (sum, it) => sum + (it.price || 0) * (it.quantity || 0),
//     0
//   );
//   const buttonDiscountAmount = ((subtotal * (buttonDiscount || 0)) / 100) || 0;
//   const afterButtonDiscount = Math.max(0, subtotal - buttonDiscountAmount);

//   const couponDiscountAmount = 0;
//   const taxAmount = Number((afterButtonDiscount * 0.05).toFixed(2));
//   const shipping = cartItems.length > 0 ? 100 : 0;
//   const finalPrice = Number(
//     (afterButtonDiscount - couponDiscountAmount + taxAmount + shipping).toFixed(2)
//   );

//   // ✅ QR Order Summary
//   const orderSummaryText = `
// 🛒 Order Summary
// Items: ${cartItems.length}
// Subtotal: ₹${subtotal.toFixed(2)}
// Final Price: ₹${finalPrice.toFixed(2)}
// Date: ${new Date().toLocaleString()}
// `;

//   // Confetti
//   const fireConfetti = () => {
//     const duration = 2000;
//     const end = Date.now() + duration;
//     (function frame() {
//       confetti({
//         particleCount: 6,
//         spread: 60,
//         origin: { x: Math.random(), y: Math.random() * 0.6 },
//         gravity: 0.6,
//       });
//       if (Date.now() < end) requestAnimationFrame(frame);
//     })();
//   };

//   // Coupon
//   const handleApplyCoupon = () => {
//     if (couponCode.trim().toUpperCase() === "HUSNA50") {
//       setCouponMessage("Coupon Applied! 🎉");
//       fireConfetti();
//       toast.success("Coupon applied! 50% discount 🎉");

//       Swal.fire({
//         icon: "success",
//         title: "Coupon Applied 🎉",
//         text: "You got 50% OFF!",
//         timer: 2000,
//         showConfirmButton: false
//       });
//     } else {
//       setCouponMessage("Invalid Coupon ❌");
//       toast.error("Invalid coupon code ❌");
//       Swal.fire({ icon: "error", title: "Invalid Coupon ❌" });
//     }
//   };

//   // Email
//   const handleSendEmail = () => {
//     if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
//       toast.error("Please enter a valid email address");
//       Swal.fire({ icon: "warning", title: "Invalid Email" });
//       return;
//     }
//     toast.info(`Order summary sent to ${email} (demo). Total: ₹${finalPrice}`);
//     Swal.fire({
//       icon: "info",
//       title: "Email Sent",
//       text: `Order summary sent to ${email} (demo).\nTotal: ₹${finalPrice}`,
//     });
//   };

//   // Purchase
//   const handleCompletePurchase = () => {
//     if (cartItems.length === 0) {
//       toast.error("Your cart is empty!");
//       Swal.fire({ icon: "error", title: "Cart is Empty" });
//       return;
//     }

//     const purchaseDetails = {
//       date: new Date().toLocaleString(),
//       items: [...cartItems],
//       totalPrice: finalPrice,
//     };

//     dispatch(placeOrder(purchaseDetails));
//     dispatch(clearCart());
//     toast.success("Purchase completed! 🎉");

//     Swal.fire({
//       icon: "success",
//       title: "Order Placed 🎉",
//       text: "Your purchase has been saved to orders!",
//     });
//   };

//   const payloadFor = (item) => (item && item.id !== undefined ? item : item);

//   // ✅ Correct UPI payment link (no spaces, URL encoded)
//   const upiId = "9347744618-q7ae@ybl";
//   const payeeName = "delicious";
//   // ✅ Correct UPI payment link (string template)
//   const upiLink = `upi://pay?pa=${"9347744618-q7ae@ybl"}&pn=${encodeURIComponent("delicious")}&am=${finalPrice.toFixed(2)}&cu=INR`;



//   return (
//     <div className="cart-container">
//       <h1 className="cart-title">🛒 Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <p className="empty-cart">Your cart is empty</p>
//       ) : (
//         <>
//           {/* Cart Items */}
//           <div className="cart-items">
//             {cartItems.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img
//                   src={item.imageUrl || item.imgurl || "/images/placeholder.png"}
//                   alt={item.name}
//                   className="cart-img"
//                 />
//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{(item.price || 0).toFixed(2)}</p>
//                   <div className="quantity-controls">
//                     <button onClick={() => dispatch(decreaseQuantity(payloadFor(item)))}>-</button>
//                     <span>{item.quantity}</span>
//                     <button onClick={() => dispatch(increaseQuantity(payloadFor(item)))}>+</button>
//                   </div>
//                 </div>
//                 {/* ✅ Styled Remove Button */}
//                 <button
//                   className="remove-btn"
//                   onClick={() => dispatch(removeFromCart(payloadFor(item)))}
//                   style={{
//                     background: "red",
//                     color: "white",
//                     border: "none",
//                     borderRadius: "6px",
//                     padding: "6px 12px",
//                     cursor: "pointer",
//                     marginLeft: "10px"
//                   }}
//                 >
//                   ❌ Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* Discount Section */}
//           <div className="discounts-section">
//             <h2>Apply Discounts</h2>
//             <div className="discount-buttons">
//               {[10, 20, 30].map((d) => (
//                 <button key={d} onClick={() => setButtonDiscount(d)}>
//                   {d}% Discount
//                 </button>
//               ))}
//               <button onClick={() => setButtonDiscount(0)}>Reset</button>
//             </div>
//             <div className="coupon">
//               <input
//                 type="text"
//                 placeholder="Enter Coupon Code"
//                 value={couponCode}
//                 onChange={(e) => setCouponCode(e.target.value)}
//               />
//               <button onClick={handleApplyCoupon}>Apply Coupon</button>
//               <p>{couponMessage}</p>
//             </div>
//           </div>

//           {/* Bill Details */}
//           <div className="bill-section">
//             <h2>Bill Details</h2>
//             <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
//             {buttonDiscount > 0 && (
//               <p>Discount ({buttonDiscount}%): -₹{buttonDiscountAmount.toFixed(2)}</p>
//             )}
//             <p>Tax (5%): ₹{taxAmount.toFixed(2)}</p>
//             <p>Delivery: ₹{shipping}</p>
//             <h2>Total: ₹{finalPrice.toFixed(2)}</h2>
//           </div>

//           {/* Email + Complete Purchase */}
//           <div className="checkout-section">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <button onClick={handleSendEmail}>Send Order Email</button>
//             <button onClick={handleCompletePurchase}>Complete Purchase</button>
//           </div>

//           {/* ✅ QR Section with Payment Methods */}
//           <div className="qr-section">
//             <h2>Payment Options</h2>
//             <div className="payment-buttons">
//               <button onClick={() => setShowQR("upi")}>Pay with UPI</button>
//               <button onClick={() => setShowQR("card")}>Pay with Card</button>
//               <button onClick={() => setShowQR("cod")}>Cash on Delivery</button>
//               <button onClick={() => setShowQR(null)}>Cancel</button>
//             </div>

//             {showQR === "upi" && (
//              <div className="qr-display">
//              <h3>📱 Scan to Pay (UPI)</h3>
//             <QRCodeCanvas value={upiLink} size={200} />
//            <p>UPI ID: {upiId}</p>
//            <p>Amount: ₹{finalPrice.toFixed(2)}</p>
//           </div>
//             )}


//             {showQR === "card" && (
//               <div className="qr-display">
//                 <h3>💳 Pay with Card</h3>
//                 <p>Redirecting to secure card payment...</p>
//               </div>
//             )}

//             {showQR === "cod" && (
//               <div className="qr-display">
//                 <h3>🚚 Cash on Delivery</h3>
//                 <p>You can pay when your order is delivered.</p>
//               </div>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;


// // src/Cart.jsx
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   decreaseQuantity,
//   increaseQuantity,
//   removeFromCart,
//   clearCart,
//   placeOrder,
// } from "./Store";
// import confetti from "canvas-confetti";
// import "./Cart.css";

// import { toast } from "react-toastify";
// import Swal from "sweetalert2";
// import { QRCodeCanvas } from "qrcode.react";

// function Cart() {
//   const cartItems = useSelector((state) => state.cart) || [];
//   const dispatch = useDispatch();

//   const [couponCode, setCouponCode] = useState("");
//   const [couponMessage, setCouponMessage] = useState("");
//   const [email, setEmail] = useState("");
//   const [buttonDiscount, setButtonDiscount] = useState(0);
//   const [showQR, setShowQR] = useState(null);

//   // Totals
//   const subtotal = cartItems.reduce(
//     (sum, it) => sum + (it.price || 0) * (it.quantity || 0),
//     0
//   );
//   const buttonDiscountAmount =
//     ((subtotal * (buttonDiscount || 0)) / 100) || 0;
//   const afterButtonDiscount = Math.max(0, subtotal - buttonDiscountAmount);

//   const couponDiscountAmount = 0;
//   const taxAmount = Number((afterButtonDiscount * 0.05).toFixed(2));
//   const shipping = cartItems.length > 0 ? 100 : 0;
//   const finalPrice = Number(
//     (afterButtonDiscount -
//       couponDiscountAmount +
//       taxAmount +
//       shipping).toFixed(2)
//   );

//   // Order Summary (QR Text)
//   const orderSummaryText = `
// 🛒 Order Summary
// Items: ${cartItems.length}
// Subtotal: ₹${subtotal.toFixed(2)}
// Final Price: ₹${finalPrice.toFixed(2)}
// Date: ${new Date().toLocaleString()}
// `;

//   // Confetti
//   const fireConfetti = () => {
//     const duration = 2000;
//     const end = Date.now() + duration;
//     (function frame() {
//       confetti({
//         particleCount: 6,
//         spread: 60,
//         origin: { x: Math.random(), y: Math.random() * 0.6 },
//         gravity: 0.6,
//       });
//       if (Date.now() < end) requestAnimationFrame(frame);
//     })();
//   };

//   // Coupon
//   const handleApplyCoupon = () => {
//     if (couponCode.trim().toUpperCase() === "HUSNA50") {
//       setCouponMessage("Coupon Applied! 🎉");
//       fireConfetti();
//       toast.success("Coupon applied! 50% discount 🎉");
//       Swal.fire({
//         icon: "success",
//         title: "Coupon Applied 🎉",
//         text: "You got 50% OFF!",
//         timer: 2000,
//         showConfirmButton: false,
//       });
//     } else {
//       setCouponMessage("Invalid Coupon ❌");
//       toast.error("Invalid coupon code ❌");
//       Swal.fire({ icon: "error", title: "Invalid Coupon ❌" });
//     }
//   };

//   // Email
//   const handleSendEmail = () => {
//     if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
//       toast.error("Please enter a valid email address");
//       Swal.fire({ icon: "warning", title: "Invalid Email" });
//       return;
//     }
//     toast.info(`Order summary sent to ${email} (demo). Total: ₹${finalPrice}`);
//     Swal.fire({
//       icon: "info",
//       title: "Email Sent",
//       text: `Order summary sent to ${email} (demo).\nTotal: ₹${finalPrice}`,
//     });
//   };

//   // Purchase
//   const handleCompletePurchase = () => {
//     if (cartItems.length === 0) {
//       toast.error("Your cart is empty!");
//       Swal.fire({ icon: "error", title: "Cart is Empty" });
//       return;
//     }
//     const purchaseDetails = {
//       date: new Date().toLocaleString(),
//       items: [...cartItems],
//       totalPrice: finalPrice,
//     };
//     dispatch(placeOrder(purchaseDetails));
//     dispatch(clearCart());
//     toast.success("Purchase completed! 🎉");
//     Swal.fire({
//       icon: "success",
//       title: "Order Placed 🎉",
//       text: "Your purchase has been saved to orders!",
//     });
//   };

//   // ✅ UPI payment link
//   const upiId = "9347744618-q7ae@ybl";
//   const payeeName = "delicious";
//   const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
//     payeeName
//   )}&am=${finalPrice.toFixed(2)}&cu=INR`;

//   return (
//     <div className="cart-container">
//       <h1 className="cart-title">🛒 Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <p className="empty-cart">Your cart is empty</p>
//       ) : (
//         <>
//           {/* Cart Items */}
//           <div className="cart-items">
//             {cartItems.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img
//                   src={
//                     item.imageUrl ||
//                     item.imgurl ||
//                     "/images/placeholder.png"
//                   }
//                   alt={item.name}
//                   className="cart-img"
//                 />
//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{(item.price || 0).toFixed(2)}</p>
//                   <div className="quantity-controls">
//                     <button
//                       className="qty-btn"
//                       onClick={() =>
//                         dispatch(decreaseQuantity(item))
//                       }
//                     >
//                       −
//                     </button>
//                     <span>{item.quantity}</span>
//                     <button
//                       className="qty-btn"
//                       onClick={() =>
//                         dispatch(increaseQuantity(item))
//                       }
//                     >
//                       +
//                     </button>
//                     <button
//                       className="remove-inline"
//                       onClick={() => dispatch(removeFromCart(item))}
//                     >
//                       ❌
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Offers Section */}
//           {subtotal < 500 && (
//             <div className="offer-banner warning">
//               🚚 Free Delivery on orders above ₹500
//             </div>
//           )}
//           {subtotal >= 1000 && (
//             <div className="offer-banner success">
//               🔥 Special Offer: Extra 20% OFF applied!
//             </div>
//           )}
//           <div className="eta-banner">
//             ⏳ Estimated Delivery: 30-40 mins
//           </div>

//           {/* Discounts */}
//           <div className="discounts-section">
//             <h2>Apply Discounts</h2>
//             <div className="discount-buttons">
//               {[10, 20, 30].map((d) => (
//                 <button
//                   key={d}
//                   className="discount-btn"
//                   onClick={() => setButtonDiscount(d)}
//                 >
//                   {d}% OFF
//                 </button>
//               ))}
//               <button
//                 className="discount-btn reset"
//                 onClick={() => setButtonDiscount(0)}
//               >
//                 Reset
//               </button>
//             </div>
//             <div className="coupon">
//               <input
//                 type="text"
//                 placeholder="Enter Coupon Code"
//                 value={couponCode}
//                 onChange={(e) => setCouponCode(e.target.value)}
//               />
//               <button className="coupon-btn" onClick={handleApplyCoupon}>
//                 Apply Coupon
//               </button>
//               <p>{couponMessage}</p>
//             </div>
//           </div>

//           {/* Bill */}
//           <div className="bill-section">
//             <h2>Bill Details</h2>
//             <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
//             {buttonDiscount > 0 && (
//               <p>
//                 Discount ({buttonDiscount}%): −₹
//                 {buttonDiscountAmount.toFixed(2)}
//               </p>
//             )}
//             <p>Tax (5%): ₹{taxAmount.toFixed(2)}</p>
//             <p>Delivery: ₹{shipping}</p>
//             <h2>Total: ₹{finalPrice.toFixed(2)}</h2>
//           </div>

//           {/* Checkout */}
//           <div className="checkout-section">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <button className="primary-btn" onClick={handleSendEmail}>
//               📧 Send Order Email
//             </button>
//             <button className="primary-btn" onClick={handleCompletePurchase}>
//               ✅ Complete Purchase
//             </button>
//           </div>

//           {/* QR Payments */}
//           <div className="qr-section">
//             <h2>Payment Options</h2>
//             <div className="payment-buttons">
//               <button className="pay-btn" onClick={() => setShowQR("upi")}>
//                 Pay with UPI
//               </button>
//               <button className="pay-btn" onClick={() => setShowQR("card")}>
//                 Pay with Card
//               </button>
//               <button className="pay-btn" onClick={() => setShowQR("cod")}>
//                 Cash on Delivery
//               </button>
//               <button className="pay-btn" onClick={() => setShowQR(null)}>
//                 Cancel
//               </button>
//             </div>

//             {showQR === "upi" && (
//               <div className="qr-display">
//                 <h3>📱 Scan to Pay (UPI)</h3>
//                 <QRCodeCanvas value={upiLink} size={200} />
//                 <p>UPI ID: {upiId}</p>
//                 <p>Amount: ₹{finalPrice.toFixed(2)}</p>
//               </div>
//             )}
//             {showQR === "card" && (
//               <div className="qr-display">
//                 <h3>💳 Pay with Card</h3>
//                 <p>Redirecting to secure card payment...</p>
//               </div>
//             )}
//             {showQR === "cod" && (
//               <div className="qr-display">
//                 <h3>🚚 Cash on Delivery</h3>
//                 <p>You can pay when your order is delivered.</p>
//               </div>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;


// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   decreaseQuantity,
//   increaseQuantity,
//   removeFromCart,
//   clearCart,
//   placeOrder,
// } from "./Store";
// import confetti from "canvas-confetti";
// import "./Cart.css";

// import { toast } from "react-toastify";
// import Swal from "sweetalert2";
// import { QRCodeCanvas } from "qrcode.react";

// function Cart() {
//   const cartItems = useSelector((state) => state.cart) || [];
//   const dispatch = useDispatch();

//   const [couponCode, setCouponCode] = useState("");
//   const [couponMessage, setCouponMessage] = useState("");
//   const [email, setEmail] = useState("");
//   const [buttonDiscount, setButtonDiscount] = useState(0);
//   const [showQR, setShowQR] = useState(null);

//   // Totals
//   const subtotal = cartItems.reduce(
//     (sum, it) => sum + (it.price || 0) * (it.quantity || 0),
//     0
//   );
//   const buttonDiscountAmount =
//     ((subtotal * (buttonDiscount || 0)) / 100) || 0;
//   const afterButtonDiscount = Math.max(0, subtotal - buttonDiscountAmount);

//   const couponDiscountAmount = 0;
//   const taxAmount = Number((afterButtonDiscount * 0.05).toFixed(2));
//   const shipping = cartItems.length > 0 ? 100 : 0;
//   const finalPrice = Number(
//     (
//       afterButtonDiscount -
//       couponDiscountAmount +
//       taxAmount +
//       shipping
//     ).toFixed(2)
//   );

//   // Confetti
//   const fireConfetti = () => {
//     const duration = 2000;
//     const end = Date.now() + duration;
//     (function frame() {
//       confetti({
//         particleCount: 6,
//         spread: 60,
//         origin: { x: Math.random(), y: Math.random() * 0.6 },
//         gravity: 0.6,
//       });
//       if (Date.now() < end) requestAnimationFrame(frame);
//     })();
//   };

//   // Coupon
//   const handleApplyCoupon = () => {
//     if (couponCode.trim().toUpperCase() === "HUSNA50") {
//       setCouponMessage("Coupon Applied! 🎉");
//       fireConfetti();
//       toast.success("Coupon applied! 50% discount 🎉");

//       Swal.fire({
//         icon: "success",
//         title: "Coupon Applied 🎉",
//         text: "You got 50% OFF!",
//         timer: 2000,
//         showConfirmButton: false,
//       });
//     } else {
//       setCouponMessage("Invalid Coupon ❌");
//       toast.error("Invalid coupon code ❌");
//       Swal.fire({ icon: "error", title: "Invalid Coupon ❌" });
//     }
//   };

//   // Email
//   const handleSendEmail = () => {
//     if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
//       toast.error("Please enter a valid email address");
//       Swal.fire({ icon: "warning", title: "Invalid Email" });
//       return;
//     }
//     toast.info(`Order summary sent to ${email} (demo). Total: ₹${finalPrice}`);
//     Swal.fire({
//       icon: "info",
//       title: "Email Sent",
//       text: `Order summary sent to ${email} (demo).\nTotal: ₹${finalPrice}`,
//     });
//   };

//   // Purchase
//   const handleCompletePurchase = () => {
//     if (cartItems.length === 0) {
//       toast.error("Your cart is empty!");
//       Swal.fire({ icon: "error", title: "Cart is Empty" });
//       return;
//     }

//     const purchaseDetails = {
//       date: new Date().toLocaleString(),
//       items: [...cartItems],
//       totalPrice: finalPrice,
//     };

//     dispatch(placeOrder(purchaseDetails));
//     dispatch(clearCart());
//     fireConfetti();
//     toast.success("Purchase completed! 🎉");

//     Swal.fire({
//       icon: "success",
//       title: "Order Placed 🎉",
//       text: "Your purchase has been saved to orders!",
//     });
//   };

//   // UPI
//   const upiId = "9347744618-q7ae@ybl";
//   const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
//     "delicious"
//   )}&am=${finalPrice.toFixed(2)}&cu=INR`;

//   return (
//     <div className="cart-container">
//       <h1 className="cart-title">🛒 Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <p className="empty-cart">Your cart is empty</p>
//       ) : (
//         <>
//           {/* Cart Items */}
//           <div className="cart-items">
//             {cartItems.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img
//                   src={
//                     item.imageUrl ||
//                     item.imgurl ||
//                     "/images/placeholder.png"
//                   }
//                   alt={item.name}
//                   className="cart-img"
//                 />
//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{(item.price || 0).toFixed(2)}</p>
//                   <div className="quantity-controls">
//                     <button
//                       className="qty-btn"
//                       onClick={() => {
//                         if (item.quantity > 1) {
//                           dispatch(decreaseQuantity(item.id));
//                         } else {
//                           dispatch(removeFromCart(item.id));
//                         }
//                       }}
//                     >
//                       -
//                     </button>
//                     <span>{item.quantity}</span>
//                     <button
//                       className="qty-btn"
//                       onClick={() =>
//                         dispatch(increaseQuantity(item.id))
//                       }
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Discounts */}
//           <div className="discounts-section">
//             <h2>Apply Discounts</h2>
//             <div className="discount-buttons">
//               {[10, 20, 30].map((d) => (
//                 <button
//                   key={d}
//                   className="outline-btn"
//                   onClick={() => setButtonDiscount(d)}
//                 >
//                   {d}% OFF
//                 </button>
//               ))}
//               <button
//                 className="outline-btn reset-btn"
//                 onClick={() => setButtonDiscount(0)}
//               >
//                 Reset
//               </button>
//             </div>
//             <div className="coupon">
//               <input
//                 type="text"
//                 placeholder="Enter Coupon Code"
//                 value={couponCode}
//                 onChange={(e) => setCouponCode(e.target.value)}
//               />
//               <button
//                 onClick={handleApplyCoupon}
//                 className="apply-coupon-btn"
//               >
//                 Apply
//               </button>
//               <p>{couponMessage}</p>
//             </div>
//           </div>

//           {/* Bill Details */}
//           <div className="bill-section">
//             <h2>Bill Details</h2>
//             <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
//             {buttonDiscount > 0 && (
//               <p>
//                 Discount ({buttonDiscount}%): -
//                 ₹{buttonDiscountAmount.toFixed(2)}
//               </p>
//             )}
//             <p>Tax (5%): ₹{taxAmount.toFixed(2)}</p>
//             <p>Delivery: ₹{shipping}</p>
//             <h2>Total: ₹{finalPrice.toFixed(2)}</h2>
//           </div>

//           {/* Checkout */}
//           <div className="checkout-section">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <button
//               onClick={handleSendEmail}
//               className="modern-btn"
//             >
//               Send Order Email
//             </button>
//             <button
//               onClick={handleCompletePurchase}
//               className="modern-btn"
//             >
//               Complete Purchase
//             </button>
//           </div>

//           {/* Payment Options */}
//           <div className="qr-section">
//             <h2>Payment Options</h2>
//             <div className="payment-buttons">
//               <button
//                 onClick={() => setShowQR("upi")}
//                 className="outline-btn"
//               >
//                 Pay with UPI
//               </button>
//               <button
//                 onClick={() => setShowQR("card")}
//                 className="outline-btn"
//               >
//                 Pay with Card
//               </button>
//               <button
//                 onClick={() => setShowQR("cod")}
//                 className="outline-btn"
//               >
//                 Cash on Delivery
//               </button>
//               <button
//                 onClick={() => setShowQR(null)}
//                 className="outline-btn reset-btn"
//               >
//                 Cancel
//               </button>
//             </div>

//             {showQR === "upi" && (
//               <div className="qr-display">
//                 <h3>📱 Scan to Pay (UPI)</h3>
//                 <QRCodeCanvas value={upiLink} size={200} />
//                 <p>UPI ID: {upiId}</p>
//                 <p>Amount: ₹{finalPrice.toFixed(2)}</p>
//               </div>
//             )}

//             {showQR === "card" && (
//               <div className="qr-display">
//                 <h3>💳 Pay with Card</h3>
//                 <p>Redirecting to secure card payment...</p>
//               </div>
//             )}

//             {showQR === "cod" && (
//               <div className="qr-display">
//                 <h3>🚚 Cash on Delivery</h3>
//                 <p>You can pay when your order is delivered.</p>
//               </div>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;

// // src/Cart.jsx
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   increaseQuantity,
//   decreaseQuantity,
//   removeFromCart,
//   clearCart,
//   placeOrder
// } from "./Store";
// import confetti from "canvas-confetti";
// import "./Cart.css";

// function Cart() {
//   const cartItems = useSelector((state) => state.cart) || [];
//   const dispatch = useDispatch();

//   const [couponCode, setCouponCode] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [paymentMethod, setPaymentMethod] = useState("");

//   // total price without discount
//   const subtotal = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const discountAmount = (subtotal * discount) / 100;
//   const totalPrice = subtotal - discountAmount;

//   const handlePlaceOrder = () => {
//     if (cartItems.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }
//     dispatch(placeOrder({ items: cartItems, totalPrice, date: new Date().toLocaleString() }));
//     dispatch(clearCart());
//     confetti();
//     alert("🎉 Order placed successfully!");
//   };

//   return (
//     <div className="cart-container">
//       <h1 className="cart-title">🛒 Your Cart</h1>

//       {cartItems.length === 0 ? (
//         <p className="empty-cart">Your cart is empty. Add some delicious food! 🍔</p>
//       ) : (
//         <>
//           {/* Cart Items */}
//           <div className="cart-items">
//             {cartItems.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img src={item.imgurl} alt={item.name} className="cart-img" />
//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price}</p>
//                   <div className="quantity-controls">
//                     <button
//                       className="qty-btn"
//                       onClick={() => dispatch(decreaseQuantity(item.id))}
//                       disabled={item.quantity <= 1}
//                     >
//                       –
//                     </button>
//                     <span>{item.quantity}</span>
//                     <button
//                       className="qty-btn"
//                       onClick={() => dispatch(increaseQuantity(item.id))}
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>
//                 <button
//                   className="outline-btn reset-btn"
//                   onClick={() => dispatch(removeFromCart(item.id))}
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* Discounts Section */}
//           <div className="discounts-section">
//             <h2>💸 Apply Discount</h2>
//             <div className="discount-buttons">
//               <button
//                 className={`outline-btn ${discount === 10 ? "active-btn" : ""}`}
//                 onClick={() => setDiscount(10)}
//               >
//                 10% OFF
//               </button>
//               <button
//                 className={`outline-btn ${discount === 20 ? "active-btn" : ""}`}
//                 onClick={() => setDiscount(20)}
//               >
//                 20% OFF
//               </button>
//               <button
//                 className={`outline-btn reset-btn`}
//                 onClick={() => setDiscount(0)}
//               >
//                 Reset
//               </button>
//             </div>
//             <div className="coupon">
//               <input
//                 type="text"
//                 placeholder="Enter coupon code"
//                 value={couponCode}
//                 onChange={(e) => setCouponCode(e.target.value)}
//               />
//               <button
//                 className="apply-coupon-btn"
//                 onClick={() =>
//                   setDiscount(couponCode === "SAVE20" ? 20 : 0)
//                 }
//               >
//                 Apply
//               </button>
//             </div>
//           </div>

//           {/* Bill Details */}
//           <div className="bill-section">
//             <h2>🧾 Bill Details</h2>
//             <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
//             <p>Discount: –₹{discountAmount.toFixed(2)}</p>
//             <h2>Total: ₹{totalPrice.toFixed(2)}</h2>
//           </div>

//           {/* Payment Section */}
//           <div className="qr-section">
//             <h2>💳 Choose Payment</h2>
//             <div className="payment-buttons">
//               <button
//                 className={`outline-btn ${paymentMethod === "upi" ? "active-btn" : ""}`}
//                 onClick={() => setPaymentMethod("upi")}
//               >
//                 UPI
//               </button>
//               <button
//                 className={`outline-btn ${paymentMethod === "card" ? "active-btn" : ""}`}
//                 onClick={() => setPaymentMethod("card")}
//               >
//                 Card
//               </button>
//               <button
//                 className={`outline-btn ${paymentMethod === "cod" ? "active-btn" : ""}`}
//                 onClick={() => setPaymentMethod("cod")}
//               >
//                 Cash on Delivery
//               </button>
//             </div>

//             {paymentMethod === "upi" && (
//               <div className="qr-display">
//                 <img src="/images/qr.png" alt="UPI QR" width="150" />
//                 <p>Scan to pay via UPI</p>
//               </div>
//             )}
//             {paymentMethod === "card" && (
//               <div className="qr-display">
//                 <input type="text" placeholder="Card Number" />
//                 <input type="text" placeholder="MM/YY" />
//                 <input type="text" placeholder="CVV" />
//               </div>
//             )}
//           </div>

//           {/* Sticky Bottom Summary */}
//           <div className="sticky-summary">
//             <span>Total: ₹{totalPrice.toFixed(2)}</span>
//             <button onClick={handlePlaceOrder}>Place Order</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;

// src/Cart.jsx
import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  placeOrder,
} from "./Store";
import confetti from "canvas-confetti";
import * as QRCode from "qrcode";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart) || [];
  const dispatch = useDispatch();

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiQR, setUpiQR] = useState(null);
  const [qrLoading, setQrLoading] = useState(false);
  const [qrError, setQrError] = useState(false);

  const applyBtnRef = useRef(null);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discountAmount = (subtotal * discount) / 100;
  const totalPrice = subtotal - discountAmount;

  // localized 1-sec confetti around Apply button
  const localBlast = () => {
    if (!applyBtnRef.current) {
      // fallback center
      confetti({
        particleCount: 150,
        spread: 120,
        startVelocity: 60,
        origin: { x: 0.5, y: 0.6 },
        colors: ["#ff007f", "#ff9a00", "#00cfff", "#9b59b6", "#2ecc71"],
        ticks: 200,
        scalar: 1.2,
      });
      return;
    }

    const rect = applyBtnRef.current.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 150,
      spread: 80,
      startVelocity: 45,
      origin: { x: originX, y: originY },
      colors: ["#ff007f", "#ff9a00", "#00cfff", "#9b59b6", "#2ecc71"],
      ticks: 200,
      scalar: 1.2,
    });
  };

  // apply coupon (Enter key or button). No alerts; localized blast.
  const applyCoupon = () => {
    if (couponCode.trim().toUpperCase() === "HUSNA50") {
      setDiscount(50);
      localBlast(); // 1-sec localized blast
    } else {
      setDiscount(0);
    }
  };

  // build UPI link (use your real VPA if different)
  const buildUpiLink = () => {
    const pa = "9347744618-q7ae@ybl"; // replace with your UPI id if needed
    const pn = "CravingsBy"; // merchant name
    const amount = totalPrice && totalPrice > 0 ? totalPrice.toFixed(2) : "0.00";
    return `upi://pay?pa=${encodeURIComponent(pa)}&pn=${encodeURIComponent(
      pn
    )}&am=${encodeURIComponent(amount)}&cu=INR`;
  };

  // generate QR when UPI chosen or total changes
  useEffect(() => {
    let mounted = true;
    const generate = async () => {
      setQrError(false);
      setUpiQR(null);

      if (paymentMethod !== "upi" || totalPrice <= 0) {
        setQrLoading(false);
        return;
      }

      setQrLoading(true);
      const upiLink = buildUpiLink();

      try {
        // QRCode.toDataURL returns a promise
        const dataUrl = await QRCode.toDataURL(upiLink, {
          width: 260,
          margin: 1,
        });
        if (mounted) {
          setUpiQR(dataUrl);
        }
      } catch (err) {
        console.error("QR generation error:", err);
        if (mounted) {
          setQrError(true);
          setUpiQR(null);
        }
      } finally {
        if (mounted) setQrLoading(false);
      }
    };

    generate();
    return () => {
      mounted = false;
    };
  }, [paymentMethod, totalPrice]);

  // open UPI link (attempt to open installed UPI app)
  const openUpiApp = () => {
    const upiLink = buildUpiLink();
    // Try direct navigation to UPI link — on mobile it will open an app if available
    window.location.href = upiLink;
  };

  // place order (keeps original functionality)
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    dispatch(
      placeOrder({
        items: cartItems,
        totalPrice,
        date: new Date().toLocaleString(),
      })
    );
    dispatch(clearCart());
    // small confetti on order success
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });

    // if UPI is selected, open UPI app after placing order (optional)
    if (paymentMethod === "upi") {
      openUpiApp();
    } else {
      // keep behavior for card / cod
      alert("🎉 Order placed successfully!");
    }
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty. Add something tasty! 🍔</p>
      ) : (
        <>
          {/* Cart items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.imgurl} alt={item.name} className="cart-img" />
                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                  <div className="quantity-controls">
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      disabled={item.quantity <= 1}
                    >
                      –
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="outline-btn reset-btn"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Discounts / Coupon */}
          <div className="discounts-section">
            <h2>💸 Apply Discount</h2>
            <div className="coupon">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
              />
              <button
                ref={applyBtnRef}
                className="apply-coupon-btn"
                onClick={applyCoupon}
              >
                Apply
              </button>
            </div>

            {discount > 0 && <p className="success-msg">🎉 50% OFF Applied!</p>}
          </div>

          {/* Bill details */}
          <div className="bill-section">
            <h2>🧾 Bill Details</h2>
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Discount: –₹{discountAmount.toFixed(2)}</p>
            <h2>Total: ₹{totalPrice.toFixed(2)}</h2>
          </div>

          {/* Payment */}
          <div className="qr-section">
            <h2>💳 Choose Payment</h2>
            <div className="payment-buttons">
              <button
                className={`outline-btn ${
                  paymentMethod === "upi" ? "active-btn" : ""
                }`}
                onClick={() => setPaymentMethod("upi")}
              >
                UPI
              </button>
              <button
                className={`outline-btn ${
                  paymentMethod === "card" ? "active-btn" : ""
                }`}
                onClick={() => setPaymentMethod("card")}
              >
                Card
              </button>
              <button
                className={`outline-btn ${
                  paymentMethod === "cod" ? "active-btn" : ""
                }`}
                onClick={() => setPaymentMethod("cod")}
              >
                Cash on Delivery
              </button>
            </div>

            {/* UPI QR & buttons */}
            {paymentMethod === "upi" && (
              <div className="qr-display">
                {qrLoading && <p>Generating QR…</p>}
                {qrError && (
                  <div>
                    <p>Unable to generate QR. Try again or use "Open in UPI app".</p>
                  </div>
                )}
                {upiQR && (
                  <div style={{ textAlign: "center" }}>
                    <img src={upiQR} alt="UPI QR" width={200} height={200} />
                    <p>Scan to pay via UPI apps</p>
                    <button className="outline-btn" onClick={openUpiApp}>
                      Open in UPI app
                    </button>
                    <p style={{ fontSize: 12, marginTop: 8 }}>
                      Or use VPA: <strong>9347744618-q7ae@ybl</strong>
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* card */}
            {paymentMethod === "card" && (
              <div className="qr-display">
                <input type="text" placeholder="Card Number" />
                <input type="text" placeholder="MM/YY" />
                <input type="text" placeholder="CVV" />
              </div>
            )}
          </div>

          {/* Sticky summary / place order */}
          <div className="sticky-summary">
            <span>Total: ₹{totalPrice.toFixed(2)}</span>
            <button onClick={handlePlaceOrder}>Place Order</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;

