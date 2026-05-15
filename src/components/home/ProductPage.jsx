import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, syncCartWithServer, updateQuantity } from "../../redux/cartSlice"; 
import { toggleWishlist, syncWishlistWithServer } from "../../redux/wishlistSlice"; 
import { Heart, Plus, Minus } from "lucide-react"; 

const ProductPage = () => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user"));
  const { category } = useParams();
  const navigate = useNavigate();
  
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const cartItems = useSelector((state) => state.cart.items);
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Handle Add to Cart
  const handleAdd = (product) => {
    dispatch(addToCart(product));
    if (user) {
      const updatedCart = [...cartItems, { ...product, quantity: 1, totalPrice: product.price }];
      dispatch(syncCartWithServer({
        userId: user.id,
        cartItems: updatedCart
      }));
    } 
  };

  // 2. Handle Quantity Change
  const handleQuantityChange = (product, amount) => {
    dispatch(updateQuantity({ id: product.id, amount }));
    if (user) {
      const updatedCart = cartItems.map(item => {
        if (item.id === product.id) {
          const newQty = amount === 1 ? item.quantity + 1 : Math.max(1, item.quantity - 1);
          return { ...item, quantity: newQty, totalPrice: newQty * item.price };
        }
        return item;
      });
      dispatch(syncCartWithServer({ userId: user.id, cartItems: updatedCart }));
    }
  };

  const handleWishlist = (e, product) => {
    e.preventDefault();
    
    dispatch(toggleWishlist(product));

    if (user) {
      const isExist = wishlistItems.some((item) => item.id === product.id);
      let updatedWishlist;

      if (isExist) {
        updatedWishlist = wishlistItems.filter((item) => item.id !== product.id);
      } else {
        updatedWishlist = [...wishlistItems, product];
      }

      dispatch(syncWishlistWithServer({
        userId: user.id,
        wishlistItems: updatedWishlist
      }));
    }
  };

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (item) => item.category.toLowerCase().trim() === category?.toLowerCase().trim()
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
        setLoading(false);
      });
  }, [category]);

  const categoryLabels = {
    quran: "Quran Verse",
    alphabet: "Alphabet Designs",
    custom: "Customized Names",
  };

  return (
    <section className="min-h-screen flex flex-col w-full bg-[#1a2421] text-white">
      <div className="flex-none items-center justify-between px-8 py-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="text-[#d4c5b3] text-sm tracking-widest uppercase hover:text-white transition"> ← Back </button>
          <h1 className="text-2xl font-serif tracking-tight text-[#d4c5b3]"> {categoryLabels[category] || "Collection"} </h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="flex-grow max-w-6xl mx-auto px-6 py-12">
        {loading ? (
          <div className="text-center py-20 uppercase tracking-[0.3em] text-[10px] opacity-50"> Loading collection... </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {products.map((product) => {
              const isWishlisted = wishlistItems.some(item => item.id === product.id);
              const cartItem = cartItems.find(item => item.id === product.id);

              return (
                <motion.div key={product.id} className="bg-[#141c1a] border border-white/5 rounded-2xl overflow-hidden group hover:border-[#d4c5b3]/30 transition-all duration-500 relative">
                  
                  {/* Wishlist Button */}
                  <button 
                    onClick={(e) => handleWishlist(e, product)} 
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:scale-110 transition-all"
                  >
                    <Heart 
                      size={18} 
                      fill={isWishlisted ? "#d4c5b3" : "none"} 
                      className={isWishlisted ? "text-[#d4c5b3]" : "text-white/50"} 
                    />
                  </button>

                  <div className="relative w-full overflow-hidden">
                    <img src={product.image} alt={product.title} className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6 text-center">
                      <h4 className="text-[#d4c5b3] font-serif text-lg tracking-wide mb-3"> {product.uniqueName || product.title} </h4>
                      <p className="text-white/80 text-sm leading-relaxed font-light line-clamp-4"> {product.description} </p>
                    </div>
                  </div>

                  <div className="p-6 text-center">
                    <h3 className="text-white font-serif text-sm tracking-widest uppercase mb-2"> {product.title} </h3>
                    <p className="text-[#d4c5b3] text-lg font-light mb-6">₹{product.price}</p>

                    {cartItem ? (
                      <div className="flex items-center justify-between border border-[#d4c5b3]/20 rounded-full px-4 py-2 bg-[#1a2421]">
                        <button onClick={() => handleQuantityChange(product, -1)} className="text-[#d4c5b3] hover:text-white transition"> <Minus size={16} /> </button>
                        <motion.span key={cartItem.quantity} initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-sm"> {cartItem.quantity} </motion.span>
                        <button onClick={() => handleQuantityChange(product, 1)} className="text-[#d4c5b3] hover:text-white transition"> <Plus size={16} /> </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAdd(product)}
                        className="w-full py-3 border border-[#d4c5b3]/20 text-[#d4c5b3] text-[10px] tracking-[0.2em] uppercase rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20"> <p className="text-gray-500 italic">No products found in this category.</p> </div>
        )}
      </div>
    </section>
  );
};

export default ProductPage;