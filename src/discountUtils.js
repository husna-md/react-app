// 

// Calculate total price of items in cart
export function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Calculate discount based on button clicks
export function calculateButtonDiscount(totalPrice, discountPercent) {
  return (totalPrice * discountPercent) / 100;
}

// Get discount percentage based on coupon code
export function getCouponDiscount(couponCode, totalPrice) {
  let discountPercent = 0;

  switch (couponCode.toUpperCase()) {
    case "HUSNA10":
      discountPercent = 10;
      break;
    case "HUSNA20":
      discountPercent = 20;
      break;
    case "HUSNA30":
      discountPercent = 30;
      break;
    default:
      discountPercent = 0;
  }

  const discountAmount = (totalPrice * discountPercent) / 100;
  const isValid = discountPercent > 0;

  return { isValid, discountPercent, discountAmount };
}