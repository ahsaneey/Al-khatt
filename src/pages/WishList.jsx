import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import { removeFromWishlist, clearWishlist, syncWishlistWithServer } from "../redux/wishlistSlice"; // sync ഇമ്പോർട്ട് ചെയ്തു
import { addToCart, syncCartWithServer } from "../redux/cartSlice";

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const cartItems = useSelector((state) => state.cart.items);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleRemove = (productId) => {
    dispatch(removeFromWishlist(productId));
    
    if (user) {
      const updatedWishlist = wishlistItems.filter(item => item.id !== productId);
      dispatch(syncWishlistWithServer({
        userId: user.id,
        wishlistItems: updatedWishlist
      }));
    }
  };

  const handleMoveToCart = (product) => {
    dispatch(addToCart(product));
    handleRemove(product.id); 

    if (user) {
      const updatedCart = [...cartItems, { ...product, quantity: 1, totalPrice: product.price }];
      dispatch(syncCartWithServer({
        userId: user.id,
        cartItems: updatedCart
      }));
    }
  };

  const handleClearAll = () => {
    dispatch(clearWishlist());
    if (user) {
      dispatch(syncWishlistWithServer({
        userId: user.id,
        wishlistItems: []
      }));
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#1a2421] text-white">
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <button
          onClick={() => navigate(-1)}
          className="text-[#d4c5b3] text-sm tracking-widest uppercase hover:text-white transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-2xl font-serif tracking-tight text-[#d4c5b3] flex items-center gap-3">
          <Heart className="w-6 h-6 fill-[#d4c5b3] text-[#d4c5b3]" /> Wishlist
        </h1>
        {wishlistItems.length > 0 ? (
          <button
            onClick={handleClearAll}
            className="text-[10px] tracking-[0.2em] uppercase text-red-400 hover:text-red-300 transition border border-red-400/30 px-4 py-2 rounded-full"
          >
            Clear All
          </button>
        ) : (
          <div className="w-20" />
        )}
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {wishlistItems.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Heart className="w-16 h-16 text-white/5 mx-auto mb-6" />
            <p className="text-[#d4c5b3] font-serif text-lg mb-2">Your wishlist is empty</p>
            <p className="text-white/40 text-sm mb-8 uppercase tracking-widest">Save your favorite masterpieces for later</p>
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 border border-[#d4c5b3]/30 text-[#d4c5b3] text-xs tracking-[0.2em] uppercase rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all"
            >
              Explore Gallery
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode='popLayout'>
              {wishlistItems.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className="bg-[#141c1a] border border-white/5 rounded-2xl overflow-hidden group hover:border-[#d4c5b3]/20 transition-all duration-500"
                >
                  <div className="relative w-full aspect-square overflow-hidden bg-black/20">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => handleRemove(product.id)}
                        className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-red-500/50 hover:bg-red-500/20 transition-all"
                      >
                        <Trash2 className="w-4 h-4 text-white/50 hover:text-red-400" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-white font-serif text-lg mb-1 tracking-wide uppercase">
                      {product.uniqueName || product.title}
                    </h3>
                    <p className="text-[#d4c5b3]/50 text-[10px] uppercase tracking-[0.2em] mb-4">
                      {product.category}
                    </p>
                    
                    <div className="flex items-center justify-between border-t border-white/5 pt-4">
                      <span className="text-[#d4c5b3] text-xl font-light">₹{product.price}</span>
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="flex items-center gap-2 px-5 py-2 bg-[#d4c5b3] text-[#1a2421] text-[10px] font-bold tracking-[0.1em] uppercase rounded-full hover:bg-white transition-all shadow-lg"
                      >
                        <ShoppingCart className="w-3 h-3" /> Move to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;