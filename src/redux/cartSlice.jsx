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
            const newItem=action.payload;
            const existingItem=state.items.find(item=>item.id===newItem.id);

            if(!existingItem){
                state.items.push({
                    ...newItem,
                    quantity:1,
                    totalPrice:newItem.price
                })
            }else{
                existingItem.quantity++;
                totalPrice:newItem.price
            }
            state.totalQuantity++;
            state.totalAmount+=newItem.price;
        },
        removeFromCart(state,action){
            const id=action.payload;
            
            
            const existingItem = state.items.find((item)=>item.id===id);

            if(existingItem){
                state.totalQuantity -= existingItem.quantity;
                state.totalAmount -= existingItem.totalPrice * existingItem.quantity;
                state.items = state.items.filter(item=>item.id!==id);

            }
        }   
    }
})
export const {addToCart,removeFromCart}=cartSlice.actions;
export default cartSlice.reducer;     
