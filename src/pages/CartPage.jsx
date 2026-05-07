import React from "react";
import { useDispatch,useSelector } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";
import {Trash2,ArrowLeft} from 'lucide-react';
import { Link } from "react-router-dom";

const CartPage=()=>{
    const {items,totalAmount}=useSelector((state)=>state.cart);
    const dispatch=useDispatch();


    return(
        <div className="min-h-screen bg-[#1a2421] text-white p-6 md:p-16 font-serif">
      {/* Back Button */}
      <Link to="/" className="flex items-center gap-2 text-[#d4c5b3] mb-10 hover:underline">
        <ArrowLeft size={18} />
        <span className="text-xs uppercase tracking-widest">Back to Gallery</span>
      </Link>

      <h1 className="text-4xl mb-12 tracking-[0.2em] uppercase">Shopping Bag</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#d4c5b3] italic text-lg mb-6">Your bag is currently empty.</p>
          <Link to="/" className="px-8 py-3 bg-[#d4c5b3] text-black uppercase text-xs tracking-widest font-bold">
            Start Exploring
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Items List */}
          <div className="lg:col-span-2">
            {items.map((item) => (
              <div key={item.id} className="flex gap-6 border-b border-[#d4c5b3]/10 py-8 items-center">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-24 h-32 object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                />
                <div className="flex-1">
                  <h3 className="text-xl tracking-wider text-[#d4c5b3] uppercase">{item.name}</h3>
                  <p className="text-sm opacity-60 mt-1">Category: {item.category}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <span className="text-sm">Qty: {item.quantity}</span>
                    <span className="text-[#d4c5b3]">${item.price}</span>
                  </div>
                </div>
                <button 
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="p-2 hover:bg-red-500/10 rounded-full transition-colors group"
                >
                  <Trash2 size={20} className="text-red-400 group-hover:text-red-500" />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-[#141c1a] p-8 h-fit border border-[#d4c5b3]/10 sticky top-24">
            <h2 className="text-xl mb-8 tracking-widest uppercase border-b border-[#d4c5b3]/20 pb-4">Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between opacity-70">
                <span>Subtotal</span>
                <span>${totalAmount}</span>
              </div>
              <div className="flex justify-between opacity-70">
                <span>Shipping</span>
                <span className="text-xs uppercase">FREE</span>
              </div>
              <div className="flex justify-between text-xl pt-4 border-t border-[#d4c5b3]/10">
                <span>Total</span>
                <span className="text-[#d4c5b3]">${totalAmount}</span>
              </div>
            </div>
            <button className="w-full bg-[#d4c5b3] text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white transition-all">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
    
}
export default CartPage
