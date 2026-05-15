import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL="http://localhost:5000/users";

export const fetchWishListFromServer=createAsyncThunk(
  "wishlist/fetchwishlist",
  async (userId)=>{
    const response = await axios.get(`${API_URL}/${userId}`);
    return response.data.wishlist || [];
  }
);

export const syncWishlistWithServer=createAsyncThunk(
  "wishlist/syncWishlist",
  async({userId,wishlistItems})=>{
    await axios.patch(`${API_URL}/${userId}`,{wishlist:wishlistItems})
  }
)

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.items.find((item) => item.id === product.id);

      if (exists) {
        state.items = state.items.filter((item) => item.id !== product.id);
      } else {
        state.items.push(product);
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearWishlist: (state) => {
      state.items = [];
    },
  },
  extraReducers:(builder)=>{
    builder.addCase(fetchWishListFromServer.fulfilled,(state,action)=>{
      state.items=action.payload;
    })
  }
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;