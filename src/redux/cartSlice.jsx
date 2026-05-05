import { createSlice } from "@reduxjs/toolkit";

const initialState={
    items:[],
    totalQuantity:0,
    totalAmount:0,
}
const cartSlice=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addToCart(state,action){
            state.items.push(action.payload)
        },
        removeFromCart(state,action){
            state.items=state.items.filter(
                items=>items.id!==action.payload
            )
        }
    }
})
export const{addToCart,removeFromCart}=cartSlice.actions;
export default cartSlice.reducer;
    