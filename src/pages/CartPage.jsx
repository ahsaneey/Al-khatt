import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, syncCartWithServer, updateQuantity, clearCart } from "../redux/cartSlice";
import { Trash2, ArrowLeft, Plus, Minus } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import { CheckOutLogic } from "../utils/checkOut";
import { motion, AnimatePresence } from "framer-motion";
import Product from "../components/home/Product";
import { syncWishlistWithServer, toggleWishlist } from "../redux/wishlistSlice";

const CartPage = () => {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const user = JSON.parse(localStorage.getItem("customerUser"));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQuantityChange = (item, amount) => {
    dispatch(updateQuantity({ id: item.id, amount }));

    if (user) {
      const updatedCart = items.map((cartItem) => {
        if (cartItem.id === item.id) {
          const newQty = amount === 1 ? cartItem.quantity + 1 : Math.max(1, cartItem.quantity - 1);
          return { ...cartItem, quantity: newQty, totalPrice: newQty * cartItem.price };
        }
        return cartItem;
      });
      
      dispatch(syncCartWithServer({
        userId: user.id,
        cartItems: updatedCart
      }));
    }
  };

  const handleDelete = (itemId) => {
    dispatch(removeFromCart(itemId));
    if (user) {
      const updatedCart = items.filter(item => item.id !== itemId);
      dispatch(syncCartWithServer({
        userId: user.id,
        cartItems: updatedCart
      }));
    }
  };
  

return (
    <div className="min-h-screen bg-[#1a2421] text-white p-6 md:p-16 font-serif">
      {/* Back Button */}
      <Link to="/" className="flex items-center gap-2 text-[#d4c5b3] mb-10 hover:underline">
        <ArrowLeft size={18} />
        <span className="text-xs uppercase tracking-widest">Back to Gallery</span>
      </Link>

      <h1 className="text-4xl mb-12 tracking-[0.2em] uppercase">Shopping Bag</h1>

      {items.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-center py-20"
        >
          <p className="text-[#d4c5b3] italic text-lg mb-6">Your bag is currently empty.</p>
          <Link to="/" className="px-8 py-3 bg-[#d4c5b3] text-black uppercase text-xs tracking-widest font-bold hover:bg-white transition-all">
            Start Exploring
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Items List */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-6 border-b border-[#d4c5b3]/10 py-8 items-center"
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-24 h-32 object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-white/5" 
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-xl tracking-wider text-[#d4c5b3] uppercase">{item.name || item.title}</h3>
                    <p className="text-sm opacity-60 mt-1">Category: {item.category}</p>
                    
                    <div className="flex items-center gap-6 mt-6">
                      <div className="flex items-center border border-[#d4c5b3]/20 rounded-full px-3 py-1">
                        <button 
                          onClick={() => handleQuantityChange(item, -1)}
                          className="p-1 hover:text-[#d4c5b3] transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        
                        <motion.span 
                          key={item.quantity}
                          initial={{ scale: 1.2, color: "#d4c5b3" }}
                          animate={{ scale: 1, color: "#fff" }}
                          className="mx-4 text-sm min-w-[20px] text-center"
                        >
                          {item.quantity}
                        </motion.span>
                        
                        <button 
                          onClick={() => handleQuantityChange(item, 1)}
                          className="p-1 hover:text-[#d4c5b3] transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <span className="text-[#d4c5b3] font-light">₹{item.totalPrice || item.price * item.quantity}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 hover:bg-red-500/10 rounded-full transition-colors group"
                  >
                    <Trash2 size={20} className="text-red-400 group-hover:text-red-500" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#141c1a] p-8 h-fit border border-[#d4c5b3]/10 sticky top-24">
              <h2 className="text-xl mb-8 tracking-widest uppercase border-b border-[#d4c5b3]/20 pb-4">Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between opacity-70">
                  <span>Subtotal</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="flex justify-between opacity-70">
                  <span>Shipping</span>
                  <span className="text-xs uppercase text-green-400">FREE</span>
                </div>
                <div className="flex justify-between text-xl pt-4 border-t border-[#d4c5b3]/10">
                  <span>Total</span>
                  <span className="text-[#d4c5b3]">₹{totalAmount}</span>
                </div>
              </div>
              <button 
                onClick={() => CheckOutLogic(items, totalAmount, dispatch, navigate, clearCart)}
                className="w-full bg-[#d4c5b3] text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white transition-all shadow-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;