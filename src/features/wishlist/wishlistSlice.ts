import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export type WishlistBook = {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
};

type WishlistState = {
  items: WishlistBook[];
};

const getUserWishlistKey = () => {
  try {
    const userData = localStorage.getItem("user"); // same key as auth
    const user = userData ? JSON.parse(userData) : null;
    return user?.id
      ? `wishlist_items_${user.id}`
      : "wishlist_items_guest";
  } catch {
    return "wishlist_items_guest";
  }
};

const loadWishlistFromLocalStorage = (): WishlistBook[] => {
  try {
    const key = getUserWishlistKey();
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveWishlistToLocalStorage = (items: WishlistBook[]) => {
  const key = getUserWishlistKey();
  localStorage.setItem(key, JSON.stringify(items));
};

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    syncWishlistFromStorage: (state) => {
      state.items = loadWishlistFromLocalStorage();
    },

    addToWishlist: (
      state,
      action: PayloadAction<WishlistBook>
    ) => {
      const exists = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (exists) {
        toast.info("Already in Wishlist", {position: "top-center"});
        return;
      }

      toast.success("Added to Wishlist", {position: "top-center"});
      
      state.items.push(action.payload);
      saveWishlistToLocalStorage(state.items);
    },

    removeFromWishlist: (
      state,
      action: PayloadAction<number>
    ) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
      saveWishlistToLocalStorage(state.items);
    },

    clearWishlist: (state) => {
      state.items = [];
      saveWishlistToLocalStorage([]);
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  syncWishlistFromStorage, 
} = wishlistSlice.actions;

export default wishlistSlice.reducer;

