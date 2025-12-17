import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export type CartBook = {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

type CartState = {
  items: CartBook[];
};

const getUserCartKey = () => {
  try {
    const userData = localStorage.getItem("user"); // 👈 auth user key
    const user = userData ? JSON.parse(userData) : null;

    return user?.id ? `cart_items_${user.id}` : "cart_items_guest";
  } catch {
    return "cart_items_guest";
  }
};

const loadCartFromLocalStorage = (): CartBook[] => {
  try {
    const key = getUserCartKey();
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveCartToLocalStorage = (items: CartBook[]) => {
  const key = getUserCartKey();
  localStorage.setItem(key, JSON.stringify(items));
};

const initialState: CartState = {
  items: loadCartFromLocalStorage(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    syncCartFromStorage: (state) => {
      state.items = loadCartFromLocalStorage();
    },

    addToCart: (state, action: PayloadAction<CartBook>) => {
      const existing = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existing) {
        toast.info("Item is already in cart", {position: "top-center"});
        return;
      }

      state.items.push(action.payload);
      toast.success("Successfully added to cart", {position: "top-center"});
      saveCartToLocalStorage(state.items);
    },


    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
      saveCartToLocalStorage(state.items);
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; qty: number }>
    ) => {
      const item = state.items.find(
        (i) => i.id === action.payload.id
      );

      if (item) {
        item.quantity = action.payload.qty;
        saveCartToLocalStorage(state.items);
      }
    },

    clearCart: (state) => {
      state.items = [];
      saveCartToLocalStorage([]);
    },

    buyNow: (state, action: PayloadAction<CartBook>) => {
      state.items = [action.payload];
      saveCartToLocalStorage(state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  buyNow,
  syncCartFromStorage, 
} = cartSlice.actions;

export default cartSlice.reducer;


