

// // Store.js
// import { configureStore, createSlice } from "@reduxjs/toolkit";

// //
// // 🥗 Product Slice
// //
// const productSlice = createSlice({
//   name: "products",
//   initialState: {
//     Veg: [
//       { id: 1, name: "Veg Meal Bowl", price: 180, imgurl: "/images/veg meal bowl.jpg" },
//       { id: 2, name: "Paneer Curry", price: 220, imgurl: "/images/paneer curry.jpg" },
//       { id: 3, name: "Veg Biryani", price: 155, imgurl: "/images/veg biryani.jpg" },
//       { id: 4, name: "Rajma(kidney bean curry)", price: 300, imgurl: "/images/Rajma (Kidney Bean Curry).jpg" },
//       { id: 5, name: "South indian thali", price: 200, imgurl: "/images/south indian thali.jpg" },
//       { id: 6, name: "veg-noodles", price: 170, imgurl: "/images/Vegetable Hakka Noodles.jpg" },
//       { id: 7, name: "Veg manchurian", price: 175, imgurl: "/images/Veg Manchurian.jpg" },
//       { id: 8, name: "veg-pulao", price: 135, imgurl: "/images/veg pulao.jpg" },
//       { id: 9, name: "palak paneer", price: 200, imgurl: "/images/palak panner.jpg" },
//       { id: 10, name: "aloo gobi", price: 215, imgurl: "/images/aloo gobi.jpg" },
//       { id: 11, name: "carrot and peenut soup", price: 200, imgurl: "/images/carrot and peenut soup.jpg" },
//       { id: 12, name: "veg soup", price: 135, imgurl: "/images/veg soup.jpg" },
//     ],
//     NonVeg: [
//       { id: 13, name: "Chicken Biryani", price: 250, imgurl: "/images/chicken biryani.jpg" },
//       { id: 14, name: "chicken curry", price: 200, imgurl: "/images/chichen curry.jpg" },
//       { id: 15, name: "chicken fry", price: 150, imgurl: "/images/chicken fry.jpg" },
//       { id: 16, name: "mutton biryani", price: 300, imgurl: "/images/mutton biryani.jpg" },
//       { id: 17, name: "mutton curry", price: 260, imgurl: "/images/mutton curry.jpg" },
//       { id: 18, name: "mutton kheema", price: 230, imgurl: "/images/mutton kheema.jpg" },
//       { id: 19, name: "mutton curry", price: 260, imgurl: "/images/mutton curry.jpg" },
//       { id: 20, name: "fish curry", price: 185, imgurl: "/images/fish curry.jpg" },
//       { id: 21, name: "fish fry", price: 135, imgurl: "/images/fish fry.jpg" },
//       { id: 22, name: "prawns curry", price: 335, imgurl: "/images/prawns curry.jpg" },
//       { id: 23, name: "egg curry", price: 85, imgurl: "/images/egg curry.jpg" },
//       { id: 24, name: "crab masala", price: 435, imgurl: "/images/crab masala.jpg" },
//     ],
//     SoftDrinks: [
//       { id: 25, name: "sprite", price: 70, imgurl: "/images/sprite.jpg" },
//       { id: 26, name: "pepsi", price: 55, imgurl: "/images/pepsi.jpg" },
//       { id: 27, name: "7up", price: 60, imgurl: "/images/7up.jpg" },
//       { id: 28, name: "fanta", price: 50, imgurl: "/images/fanta.jpg" },
//       { id: 29, name: "mirinda", price: 60, imgurl: "/images/mirinda.jpg" },
//       { id: 30, name: "monster energy", price: 99, imgurl: "/images/monster energy .jpg" },
//       { id: 31, name: "red bull", price: 143, imgurl: "/images/red bull.jpg" },
//       { id: 32, name: "maaza", price: 89, imgurl: "/images/maaza.jpg" },
//     ],
//     Desserts: [
//       { id: 33, name: "Chocolate Cake", price: 150, imgurl: "/images/chocolate cake.jpg" },
//       { id: 34, name: "Ice Cream", price: 100, imgurl: "/images/ice cream.jpg" },
//       { id: 35, name: "Gulab Jamun", price: 120, imgurl: "/images/gulab jamun.jpg" },
//       { id: 36, name: "apple pie", price: 220, imgurl: "/images/apple pie.jpg" },
//       { id: 37, name: "brownie", price: 130, imgurl: "/images/brownie.jpg" },
//       { id: 38, name: "cheese cake", price: 220, imgurl: "/images/cheesecake.jpg" },
//       { id: 39, name: "cupcake", price: 150, imgurl: "/images/cupcake.jpg" },
//       { id: 40, name: "donuts", price: 175, imgurl: "/images/donuts.jpg" },
//       { id: 41, name: "macaroons", price: 75, imgurl: "/images/macarons.jpg" },
//       { id: 42, name: "pudding dessert", price: 275, imgurl: "/images/pudding dessert.jpg" },
//       { id: 43, name: "tiramisu", price: 95, imgurl: "/images/tiramisu.jpg" },
//     ],
//   },
//   reducers: {},
// });

// //
// // 🛒 Cart Slice
// //
// const cartSlice = createSlice({
//   name: "cart",
//   initialState: [],
//   reducers: {
//     addToCart: (state, action) => {
//       const existing = state.find((item) => item.id === action.payload.id);
//       if (existing) {
//         existing.quantity += 1;
//       } else {
//         state.push({ ...action.payload, quantity: 1 });
//       }
//     },
//     removeFromCart: (state, action) => {
//       return state.filter((item) => item.id !== action.payload);
//     },
//     increaseQuantity: (state, action) => {
//       const existing = state.find((item) => item.id === action.payload);
//       if (existing) existing.quantity += 1;
//     },
//     decreaseQuantity: (state, action) => {
//       const existing = state.find((item) => item.id === action.payload);
//       if (existing && existing.quantity > 1) {
//         existing.quantity -= 1;
//       } else {
//         return state.filter((item) => item.id !== action.payload);
//       }
//     },
//     clearCart: () => {
//       return [];
//     },
//   },
// });

// //
// // 📦 Orders Slice
// //
// const ordersSlice = createSlice({
//   name: "orders",
//   initialState: [],
//   reducers: {
//     placeOrder: (state, action) => {
//       state.push(action.payload); // save new order
//     },
//   },
// });

// //
// // ✅ Export Actions
// //
// export const {
//   addToCart,
//   removeFromCart,
//   increaseQuantity,
//   decreaseQuantity,
//   clearCart,
// } = cartSlice.actions;

// export const { placeOrder } = ordersSlice.actions;

// //
// // ✅ Configure Store
// //
// const store = configureStore({
//   reducer: {
//     ps: productSlice.reducer,
//     cart: cartSlice.reducer,
//     orders: ordersSlice.reducer,
//   },
// });

// export default store;


// // Store.js
// import { configureStore, createSlice } from "@reduxjs/toolkit";

// //
// // 🥗 Product Slice
// //
// const productSlice = createSlice({
//   name: "products",
//   initialState: {
//     Veg: [
//       { 
//         id: 1, 
//         name: "Veg Meal Bowl", 
//         price: 180, 
//         imgurl: "/images/veg meal bowl.jpg",
//         category: "Rice",
//         bestseller: true,
//         rating: 4.5,
//         deliveryTime: 25
//       },
//       { 
//         id: 2, 
//         name: "Paneer Curry", 
//         price: 220, 
//         imgurl: "/images/paneer curry.jpg",
//         category: "North Indian",
//         bestseller: false,
//         rating: 4.2,
//         deliveryTime: 30
//       },
//       { 
//         id: 3, 
//         name: "Veg Biryani", 
//         price: 155, 
//         imgurl: "/images/veg biryani.jpg",
//         category: "South Indian",
//         bestseller: true,
//         rating: 4.8,
//         deliveryTime: 35
//       },
//       { 
//         id: 4, 
//         name: "Rajma (Kidney Bean Curry)", 
//         price: 300, 
//         imgurl: "/images/Rajma (Kidney Bean Curry).jpg",
//         category: "North Indian",
//         bestseller: false,
//         rating: 4.0,
//         deliveryTime: 28
//       },
//       { 
//         id: 5, 
//         name: "South Indian Thali", 
//         price: 200, 
//         imgurl: "/images/south indian thali.jpg",
//         category: "South Indian",
//         bestseller: true,
//         rating: 4.7,
//         deliveryTime: 40
//       },
//       { 
//         id: 6, 
//         name: "Veg Noodles", 
//         price: 170, 
//         imgurl: "/images/Vegetable Hakka Noodles.jpg",
//         category: "Snacks",
//         bestseller: false,
//         rating: 4.3,
//         deliveryTime: 20
//       },
//       { 
//         id: 7, 
//         name: "Veg Manchurian", 
//         price: 175, 
//         imgurl: "/images/Veg Manchurian.jpg",
//         category: "Snacks",
//         bestseller: true,
//         rating: 4.6,
//         deliveryTime: 22
//       },
//       { 
//         id: 8, 
//         name: "Veg Pulao", 
//         price: 135, 
//         imgurl: "/images/veg pulao.jpg",
//         category: "Rice",
//         bestseller: false,
//         rating: 4.1,
//         deliveryTime: 18
//       },
//       { 
//         id: 9, 
//         name: "Palak Paneer", 
//         price: 200, 
//         imgurl: "/images/palak panner.jpg",
//         category: "North Indian",
//         bestseller: true,
//         rating: 4.4,
//         deliveryTime: 27
//       },
//       { 
//         id: 10, 
//         name: "Aloo Gobi", 
//         price: 215, 
//         imgurl: "/images/aloo gobi.jpg",
//         category: "North Indian",
//         bestseller: false,
//         rating: 4.2,
//         deliveryTime: 25
//       },
//       { 
//         id: 11, 
//         name: "Carrot and Peanut Soup", 
//         price: 200, 
//         imgurl: "/images/carrot and peenut soup.jpg",
//         category: "Snacks",
//         bestseller: false,
//         rating: 4.0,
//         deliveryTime: 15
//       },
//       { 
//         id: 12, 
//         name: "Veg Soup", 
//         price: 135, 
//         imgurl: "/images/veg soup.jpg",
//         category: "Snacks",
//         bestseller: true,
//         rating: 4.3,
//         deliveryTime: 12
//       },
//     ],
//     NonVeg: [
//       { id: 13, name: "Chicken Biryani", price: 250, imgurl: "/images/chicken biryani.jpg" },
//       { id: 14, name: "Chicken Curry", price: 200, imgurl: "/images/chichen curry.jpg" },
//       { id: 15, name: "Chicken Fry", price: 150, imgurl: "/images/chicken fry.jpg" },
//       { id: 16, name: "Mutton Biryani", price: 300, imgurl: "/images/mutton biryani.jpg" },
//       { id: 17, name: "Mutton Curry", price: 260, imgurl: "/images/mutton curry.jpg" },
//       { id: 18, name: "Mutton Kheema", price: 230, imgurl: "/images/mutton kheema.jpg" },
//       { id: 19, name: "Mutton Curry", price: 260, imgurl: "/images/mutton curry.jpg" },
//       { id: 20, name: "Fish Curry", price: 185, imgurl: "/images/fish curry.jpg" },
//       { id: 21, name: "Fish Fry", price: 135, imgurl: "/images/fish fry.jpg" },
//       { id: 22, name: "Prawns Curry", price: 335, imgurl: "/images/prawns curry.jpg" },
//       { id: 23, name: "Egg Curry", price: 85, imgurl: "/images/egg curry.jpg" },
//       { id: 24, name: "Crab Masala", price: 435, imgurl: "/images/crab masala.jpg" },
//     ],
//     SoftDrinks: [
//       { id: 25, name: "Sprite", price: 70, imgurl: "/images/sprite.jpg" },
//       { id: 26, name: "Pepsi", price: 55, imgurl: "/images/pepsi.jpg" },
//       { id: 27, name: "7Up", price: 60, imgurl: "/images/7up.jpg" },
//       { id: 28, name: "Fanta", price: 50, imgurl: "/images/fanta.jpg" },
//       { id: 29, name: "Mirinda", price: 60, imgurl: "/images/mirinda.jpg" },
//       { id: 30, name: "Monster Energy", price: 99, imgurl: "/images/monster energy .jpg" },
//       { id: 31, name: "Red Bull", price: 143, imgurl: "/images/red bull.jpg" },
//       { id: 32, name: "Maaza", price: 89, imgurl: "/images/maaza.jpg" },
//     ],
//     Desserts: [
//       { id: 33, name: "Chocolate Cake", price: 150, imgurl: "/images/chocolate cake.jpg" },
//       { id: 34, name: "Ice Cream", price: 100, imgurl: "/images/ice cream.jpg" },
//       { id: 35, name: "Gulab Jamun", price: 120, imgurl: "/images/gulab jamun.jpg" },
//       { id: 36, name: "Apple Pie", price: 220, imgurl: "/images/apple pie.jpg" },
//       { id: 37, name: "Brownie", price: 130, imgurl: "/images/brownie.jpg" },
//       { id: 38, name: "Cheese Cake", price: 220, imgurl: "/images/cheesecake.jpg" },
//       { id: 39, name: "Cupcake", price: 150, imgurl: "/images/cupcake.jpg" },
//       { id: 40, name: "Donuts", price: 175, imgurl: "/images/donuts.jpg" },
//       { id: 41, name: "Macaroons", price: 75, imgurl: "/images/macarons.jpg" },
//       { id: 42, name: "Pudding Dessert", price: 275, imgurl: "/images/pudding dessert.jpg" },
//       { id: 43, name: "Tiramisu", price: 95, imgurl: "/images/tiramisu.jpg" },
//     ],
//   },
//   reducers: {},
// });

// //
// // 🛒 Cart Slice
// //
// const cartSlice = createSlice({
//   name: "cart",
//   initialState: [],
//   reducers: {
//     addToCart: (state, action) => {
//       const existing = state.find((item) => item.id === action.payload.id);
//       if (existing) {
//         existing.quantity += 1;
//       } else {
//         state.push({ ...action.payload, quantity: 1 });
//       }
//     },
//     removeFromCart: (state, action) => {
//       return state.filter((item) => item.id !== action.payload);
//     },
//     increaseQuantity: (state, action) => {
//       const existing = state.find((item) => item.id === action.payload);
//       if (existing) existing.quantity += 1;
//     },
//     decreaseQuantity: (state, action) => {
//       const existing = state.find((item) => item.id === action.payload);
//       if (existing && existing.quantity > 1) {
//         existing.quantity -= 1;
//       } else {
//         return state.filter((item) => item.id !== action.payload);
//       }
//     },
//     clearCart: () => {
//       return [];
//     },
//   },
// });

// //
// // 📦 Orders Slice
// //
// const ordersSlice = createSlice({
//   name: "orders",
//   initialState: [],
//   reducers: {
//     placeOrder: (state, action) => {
//       state.push(action.payload); // save new order
//     },
//   },
// });

// //
// // ✅ Export Actions
// //
// export const {
//   addToCart,
//   removeFromCart,
//   increaseQuantity,
//   decreaseQuantity,
//   clearCart,
// } = cartSlice.actions;

// export const { placeOrder } = ordersSlice.actions;

// //
// // ✅ Configure Store
// //
// const store = configureStore({
//   reducer: {
//     ps: productSlice.reducer,
//     cart: cartSlice.reducer,
//     orders: ordersSlice.reducer,
//   },
// });

// export default store;

// Store.js
import { configureStore, createSlice } from "@reduxjs/toolkit";

//
// 🥗 Product Slice
//
const productSlice = createSlice({
  name: "products",
  initialState: {
    Veg: [
      { id: 1, name: "Veg Meal Bowl", price: 180, imgurl: "/images/veg meal bowl.jpg", category: "Rice", bestseller: true, rating: 4.5, time: 30 },
      { id: 2, name: "Paneer Curry", price: 220, imgurl: "/images/paneer curry.jpg", category: "North Indian", bestseller: true, rating: 4.2, time: 25 },
      { id: 3, name: "Veg Biryani", price: 155, imgurl: "/images/veg biryani.jpg", category: "Rice", bestseller: false, rating: 4.0, time: 20 },
      { id: 4, name: "Rajma(kidney bean curry)", price: 300, imgurl: "/images/Rajma (Kidney Bean Curry).jpg", category: "North Indian", bestseller: false, rating: 4.1, time: 25 },
      { id: 5, name: "South Indian Thali", price: 200, imgurl: "/images/south indian thali.jpg", category: "South Indian", bestseller: true, rating: 4.5, time: 30 },
      { id: 6, name: "Veg Noodles", price: 170, imgurl: "/images/Vegetable Hakka Noodles.jpg", category: "Snacks", bestseller: false, rating: 4.0, time: 20 },
      { id: 7, name: "Veg Manchurian", price: 175, imgurl: "/images/Veg Manchurian.jpg", category: "Snacks", bestseller: true, rating: 4.3, time: 25 },
      { id: 8, name: "Veg Pulao", price: 135, imgurl: "/images/veg pulao.jpg", category: "Rice", bestseller: false, rating: 4.0, time: 20 },
      { id: 9, name: "Palak Paneer", price: 200, imgurl: "/images/palak panner.jpg", category: "North Indian", bestseller: true, rating: 4.4, time: 25 },
      { id: 10, name: "Aloo Gobi", price: 215, imgurl: "/images/aloo gobi.jpg", category: "North Indian", bestseller: false, rating: 4.1, time: 25 },
          ],

    NonVeg: [
      { id: 11, name: "Chicken Biryani", price: 250, imgurl: "/images/chicken biryani.jpg", category: "Chicken", bestseller: true, rating: 4.6, time: 30 },
      { id: 12, name: "Chicken Curry", price: 200, imgurl: "/images/chichen curry.jpg", category: "Chicken", bestseller: true, rating: 4.4, time: 25 },
      { id: 13, name: "Chicken Fry", price: 150, imgurl: "/images/chicken fry.jpg", category: "Chicken", bestseller: false, rating: 4.1, time: 20 },
      { id: 14, name: "Mutton Biryani", price: 300, imgurl: "/images/mutton biryani.jpg", category: "Mutton", bestseller: true, rating: 4.7, time: 35 },
      { id: 15, name: "Mutton Curry", price: 260, imgurl: "/images/mutton curry.jpg", category: "Mutton", bestseller: false, rating: 4.3, time: 30 },
      { id: 16, name: "Mutton Kheema", price: 230, imgurl: "/images/mutton kheema.jpg", category: "Mutton", bestseller: false, rating: 4.2, time: 25 },
      { id: 17, name: "Fish Curry", price: 185, imgurl: "/images/fish curry.jpg", category: "Seafood", bestseller: false, rating: 4.1, time: 20 },
      { id: 18, name: "Fish Fry", price: 135, imgurl: "/images/fish fry.jpg", category: "Seafood", bestseller: true, rating: 4.5, time: 25 },
      { id: 19, name: "Prawns Curry", price: 335, imgurl: "/images/prawns curry.jpg", category: "Seafood", bestseller: true, rating: 4.6, time: 30 },
      { id: 20, name: "Egg Curry", price: 85, imgurl: "/images/egg curry.jpg", category: "Egg", bestseller: false, rating: 4.0, time: 15 },
      { id: 21, name: "Crab Masala", price: 435, imgurl: "/images/crab masala.jpg", category: "Seafood", bestseller: true, rating: 4.8, time: 40 },
    ],

    SoftDrinks: [
      { id: 22, name: "Sprite", price: 70, imgurl: "/images/sprite.jpg", category: "Cold Drinks", bestseller: true, rating: 4.2, time: 5 },
      { id: 23, name: "Pepsi", price: 55, imgurl: "/images/pepsi.jpg", category: "Cold Drinks", bestseller: true, rating: 4.0, time: 5 },
      { id: 24, name: "7Up", price: 60, imgurl: "/images/7up.jpg", category: "Cold Drinks", bestseller: false, rating: 4.1, time: 5 },
      { id: 25, name: "Fanta", price: 50, imgurl: "/images/fanta.jpg", category: "Cold Drinks", bestseller: false, rating: 4.0, time: 5 },
      { id: 26, name: "Mirinda", price: 60, imgurl: "/images/mirinda.jpg", category: "Cold Drinks", bestseller: false, rating: 4.0, time: 5 },
      { id: 27, name: "Monster Energy", price: 99, imgurl: "/images/monster energy .jpg", category: "Energy Drinks", bestseller: true, rating: 4.3, time: 5 },
      { id: 28, name: "Red Bull", price: 143, imgurl: "/images/red bull.jpg", category: "Energy Drinks", bestseller: true, rating: 4.5, time: 5 },
      { id: 29, name: "Maaza", price: 89, imgurl: "/images/maaza.jpg", category: "Juice", bestseller: false, rating: 4.0, time: 5 },
    ],

    Desserts: [
      { id: 30, name: "Chocolate Cake", price: 150, imgurl: "/images/chocolate cake.jpg", category: "Cakes", bestseller: true, rating: 4.6, time: 5 },
      { id: 31, name: "Ice Cream", price: 100, imgurl: "/images/ice cream.jpg", category: "Ice Cream", bestseller: false, rating: 4.2, time: 5 },
      { id: 32, name: "Gulab Jamun", price: 120, imgurl: "/images/gulab jamun.jpg", category: "Indian Sweets", bestseller: true, rating: 4.4, time: 5 },
      { id: 33, name: "Apple Pie", price: 220, imgurl: "/images/apple pie.jpg", category: "Cakes", bestseller: false, rating: 4.1, time: 5 },
      { id: 34, name: "Brownie", price: 130, imgurl: "/images/brownie.jpg", category: "Cakes", bestseller: false, rating: 4.0, time: 5 },
      { id: 35, name: "Cheesecake", price: 220, imgurl: "/images/cheesecake.jpg", category: "Cakes", bestseller: true, rating: 4.5, time: 5 },
      { id: 36, name: "Cupcake", price: 150, imgurl: "/images/cupcake.jpg", category: "Cakes", bestseller: false, rating: 4.2, time: 5 },
      { id: 37, name: "Donuts", price: 175, imgurl: "/images/donuts.jpg", category: "Cakes", bestseller: true, rating: 4.3, time: 5 },
      { id: 38, name: "Macaroons", price: 75, imgurl: "/images/macarons.jpg", category: "Cakes", bestseller: false, rating: 4.0, time: 5 },
      { id: 39, name: "Pudding Dessert", price: 275, imgurl: "/images/pudding dessert.jpg", category: "Puddings", bestseller: true, rating: 4.7, time: 5 },
      { id: 40, name: "Tiramisu", price: 95, imgurl: "/images/tiramisu.jpg", category: "Cakes", bestseller: false, rating: 4.1, time: 5 },
    ],
  },
  reducers: {},
});

//
// 🛒 Cart Slice
//
const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => state.filter((item) => item.id !== action.payload),
    increaseQuantity: (state, action) => {
      const existing = state.find((item) => item.id === action.payload);
      if (existing) existing.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const existing = state.find((item) => item.id === action.payload);
      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
      } else {
        return state.filter((item) => item.id !== action.payload);
      }
    },
    clearCart: () => [],
  },
});

//
// 📦 Orders Slice
//
const ordersSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    placeOrder: (state, action) => {
      state.push(action.payload);
    },
  },
});

//
// ✅ Export Actions
//
export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export const { placeOrder } = ordersSlice.actions;

//
// ✅ Configure Store
//
const store = configureStore({
  reducer: {
    ps: productSlice.reducer,
    cart: cartSlice.reducer,
    orders: ordersSlice.reducer,
  },
});

export default store;

