import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cart: [],
  
  addToCart: (item) => set((state) => {
    const cartItemId = `${item.id}-${item.size}-${item.color}`;
    const existingItem = state.cart.find(i => i.cartItemId === cartItemId);
    
    if (existingItem) {
      return {
        cart: state.cart.map(i => 
          i.cartItemId === cartItemId 
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        )
      };
    } else {
      return { cart: [...state.cart, { ...item, cartItemId, quantity: 1 }] };
    }
  }),
  
  incrementQuantity: (id) => set((state) => ({
    cart: state.cart.map(item => 
      item.cartItemId === id 
        ? { ...item, quantity: item.quantity + 1 } 
        : item
    )
  })),
  
  decrementQuantity: (id) => set((state) => {
    const existingItem = state.cart.find(i => i.cartItemId === id);
    if (existingItem && existingItem.quantity > 1) {
      return { 
        cart: state.cart.map(i => 
          i.cartItemId === id ? { ...i, quantity: i.quantity - 1 } : i
        ) 
      };
    } else if (existingItem && existingItem.quantity === 1) {
      return { cart: state.cart.filter(i => i.cartItemId !== id) };
    }
    return state;
  }),
  
  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter(item => item.cartItemId !== id)
  })),
  
  clearCart: () => set({ cart: [] })
}));
