import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/users";


export const fetchCartFromServer = createAsyncThunk(
    "cart/fetchCart",
    async (userId) => {
        const response = await axios.get(`${API_URL}/${userId}`);
        return response.data.cart || [];
    }
);
{/*uddate information to servr*/}
export const syncCartWithServer = createAsyncThunk(
    "cart/syncCart",
    async ({ userId, cartItems }) => {
        await axios.patch(`${API_URL}/${userId}`, { cart: cartItems });
    }
);
export const clearCartFromServer = createAsyncThunk(
    "cart/clearCartFromServer",
    async (userId, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:5000/users/${userId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ cart: [] }), 
            });

            if (!response.ok) {
                throw new Error("Server error while clearing cart");
            }

            const data = await response.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
       
        replaceCart(state, action) { //update with new cart
            state.items = action.payload.items;
            state.totalQuantity = action.payload.totalQuantity;
            state.totalAmount = action.payload.totalAmount;
        },
        addToCart(state, action) {
            const newItem = action.payload;
            const existingItem = state.items.find(item => item.id === newItem.id);

            if (!existingItem) {
                state.items.push({
                    ...newItem,
                    quantity: 1,
                    totalPrice: newItem.price
                });
            } else {
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            }
            state.totalQuantity++;
            state.totalAmount += newItem.price;
        },
        updateQuantity(state,action){
            const{id,amount}=action.payload;
            const existingItem=state.items.find(item=>item.id===id);
            if(existingItem){
                if(amount===1){
                    existingItem.quantity++;
                    existingItem.totalPrice+=existingItem.price;
                    state.totalQuantity++;
                    state.totalAmount+=existingItem.price
                }else if(amount===-1 && existingItem.quantity>1){
                    existingItem.quantity--;
                    existingItem.totalPrice-=existingItem.price;
                    state.totalQuantity--;
                    state.totalAmount-=existingItem.price
                }
            }
        },
        removeFromCart(state, action) {
            const id = action.payload;
            const existingItem = state.items.find((item) => item.id === id);

            if (existingItem) {
                state.totalQuantity -= existingItem.quantity;
                state.totalAmount -= existingItem.totalPrice;
                state.items = state.items.filter(item => item.id !== id);
            }
        },
        clearCart(state) { //after checkout
            state.items = [];
            state.totalQuantity = 0;
            state.totalAmount = 0;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchCartFromServer.fulfilled, (state, action) => {
            const cartItems = action.payload;
            state.items = cartItems;
            state.totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
            state.totalAmount = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
        });
    }
});

export const { addToCart, removeFromCart, clearCart, replaceCart,updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;