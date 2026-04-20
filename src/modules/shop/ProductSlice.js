import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  selectedProductId: null,
  selectedProductDetails: null,
  status: 'idle',
  cart: [],
  orders: [], // NEW: Stores the history of placed orders
  hasUnreadNotifications: false,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setSelectedProductId: (state, action) => {
      state.selectedProductId = action.payload;
    },
    setProductDetails: (state, action) => {
      state.selectedProductDetails = action.payload;
    },
    toggleFavorite: (state, action) => {
      const product = state.products.find(p => p.id === action.payload);
      if (product) {
        product.isFavorite = !product.isFavorite;
      }
      if (state.selectedProductDetails && state.selectedProductDetails.id === action.payload) {
        state.selectedProductDetails.isFavorite = !state.selectedProductDetails.isFavorite;
      }
    },
    addToCart: (state, action) => {
      const { id, title, price, image, size, color } = action.payload;
      const cartItemId = `${id}-${size}-${color}`;
      const existingItem = state.cart.find(item => item.cartItemId === cartItemId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, cartItemId, quantity: 1 });
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.cart.find(item => item.cartItemId === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity: (state, action) => {
      const item = state.cart.find(item => item.cartItemId === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else if (item && item.quantity === 1) {
        state.cart = state.cart.filter(i => i.cartItemId !== action.payload);
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.cartItemId !== action.payload);
    },
    
    // NEW: Handles the transition from Cart to Order History
    placeOrder: (state, action) => {
      const { total, address, paymentMethod, items } = action.payload;
      
      const newOrder = {
        orderId: `ORD-${Date.now()}`,
        items: items || [],       // Use passed cart items from Zustand
        address: address,
        paymentMethod: paymentMethod,
        orderDate: new Date().toISOString(),
        // Timeline status for tracking
        statusTimeline: {
          processing: true,           // Day 1: Always true on placement
          shipped: false,             // Day 2
          delivered: false            // Day 3
        }
      };

      state.orders.unshift(newOrder); // Adds newest order to the top of the list
      state.cart = [];                // Clears the cart after successful payment
      state.hasUnreadNotifications = true;
    },
    markNotificationsAsRead: (state) => {
      state.hasUnreadNotifications = false;
    }
  }
});

export const { 
  setProducts, 
  setSelectedProductId, 
  setProductDetails, 
  toggleFavorite, 
  addToCart, 
  incrementQuantity, 
  decrementQuantity, 
  removeFromCart,
  placeOrder, // Exported for use in PaymentScreen
  markNotificationsAsRead
} = productSlice.actions;

export default productSlice.reducer;