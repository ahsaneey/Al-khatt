import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, syncCartWithServer, updateQuantity } from "../../redux/cartSlice"; 
import { toggleWishlist, syncWishlistWithServer } from "../../redux/wishlistSlice"; 
import { Heart, Plus, Minus, SlidersHorizontal } from "lucide-react"; 
import { toast } from "react-toastify";

const ProductPage = () => {
  const dispatch = useDispatch();
  const { category } = useParams();
  const navigate = useNavigate();
  

  const user = JSON.parse(localStorage.getItem("customerUser"));
 
  const adminUser = JSON.parse(localStorage.getItem("adminUser"));
  
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const cartItems = useSelector((state) => state.cart.items);
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [selectedStyle, setSelectedStyle] = useState("all");
  const [sortByPrice, setSortByPrice] = useState("default");

  // 1. Handle Add to Cart
  const handleAdd = (product) => {
    
    if (adminUser) {
      toast.error("Admins cannot add items to cart! ❌", { theme: "dark", position: "bottom-right" });
      return;
    }

   
    if (!user) {
      toast.warning("Please login to add items to cart! 🔑", { theme: "dark", position: "bottom-right" });
      navigate("/login", { state: { from: window.location.pathname } }); 
      return;
    }

   
    dispatch(addToCart(product));

    toast.success(`${product.name} added to cart! 🛒`, {
      position: "bottom-right",
      theme: "dark",
      autoClose: 2500,
    });

    const updatedCart = [...cartItems, { ...product, quantity: 1, totalPrice: product.price }];
    dispatch(syncCartWithServer({
      userId: user.id,
      cartItems: updatedCart
    }));
  };

  // 2. Handle Quantity Change
  const handleQuantityChange = (product, amount) => {
    if (adminUser) return; 
    if (!user) return; 

    dispatch(updateQuantity({ id: product.id, amount }));
    
    if (amount === 1) {
      toast.info(`Increased quantity of ${product.name}`, { position: "bottom-right", theme: "dark", autoClose: 1500 });
    } else {
      toast.info(`Decreased quantity of ${product.name}`, { position: "bottom-right", theme: "dark", autoClose: 1500 });
    }

    const updatedCart = cartItems.map(item => {
      if (item.id === product.id) {
        const newQty = amount === 1 ? item.quantity + 1 : Math.max(1, item.quantity - 1);
        return { ...item, quantity: newQty, totalPrice: newQty * item.price };
      }
      return item;
    });
    dispatch(syncCartWithServer({ userId: user.id, cartItems: updatedCart }));
  };

  // 3. Handle Wishlist Toggle
  const handleWishlist = (e, product) => {
    e.preventDefault();

  
    if (adminUser) {
      toast.error("Admins cannot use Wishlist! ❌", { theme: "dark", position: "bottom-right" });
      return;
    }
    if (!user) {
      toast.warning("Please login to use wishlist! 🔑", { theme: "dark", position: "bottom-right" });
      navigate("/login", { state: { from: window.location.pathname } });
      return;
    }

    dispatch(toggleWishlist(product));

    const isExist = wishlistItems.some((item) => item.id === product.id);
    
    if (isExist) {
      toast.info(`Removed ${product.name} from wishlist.`, {
        position: "bottom-right",
        theme: "dark",
        autoClose: 2000,
      });
    } else {
      toast.success(`Added ${product.name} to wishlist! ❤️`, {
        position: "bottom-right",
        theme: "dark",
        autoClose: 2000,
      });
    }

    let updatedWishlist = isExist 
      ? wishlistItems.filter((item) => item.id !== product.id)
      : [...wishlistItems, product];

    dispatch(syncWishlistWithServer({
      userId: user.id,
      wishlistItems: updatedWishlist
    }));
  };

  const handleCustomOrderClick = () => {
    if (!user && !adminUser) {
      navigate("/login"); 
    } else {
      navigate("/contact"); 
    }
  };

  // Fetch Products From Backend
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (item) => item.category.toLowerCase().trim() === category?.toLowerCase().trim() &&
          item.isDeleted!==true
        );
        setProducts(filtered);
        setFilteredProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
        setLoading(false);
      });
  }, [category]);

  // Apply Filtering and Sorting
  useEffect(() => {
    let result = [...products];

    // Style Filter using text search
    if (selectedStyle !== "all") {
      result = result.filter((product) => {
        const textToSearch = `${product.title} ${product.description} ${product.uniqueName || ""}`.toLowerCase();
        return textToSearch.includes(selectedStyle.toLowerCase());
      });
    }

    // Price Sort
    if (sortByPrice === "lowHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortByPrice === "highLow") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [selectedStyle, sortByPrice, products]);

  const categoryLabels = {
    quran: "Quran Verse",
    alphabet: "Alphabet Designs",
    custom: "Customized Names",
  };

  return (
    <section className="min-h-screen flex flex-col w-full bg-[#1a2421] text-white">
      
      {/* Top Header Navigation */}
      <div className="flex-none px-8 py-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="text-[#d4c5b3] text-sm tracking-widest uppercase hover:text-white transition cursor-pointer"> ← Back </button>
          <h1 className="text-2xl font-serif tracking-tight text-[#d4c5b3]"> {categoryLabels[category] || "Collection"} </h1>
          
          <button 
            onClick={handleCustomOrderClick}
            className="text-[10px] tracking-widest uppercase bg-transparent border border-[#d4c5b3]/30 text-[#d4c5b3] px-4 py-2 rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all cursor-pointer"
          >
            Custom Order
          </button>
        </div>
      </div>

      <div className="bg-[#141c1a] border-b border-white/5 px-8 py-3 flex items-center justify-between">
        
        {/* Left Side: Filter Icon & Text */}
        <div className="flex items-center gap-2 text-[#d4c5b3]/70 text-xs font-semibold uppercase tracking-[0.2em]">
          <SlidersHorizontal size={14} className="stroke-[1.5]" />
        </div>

        {/* Right Side: Inline Minimal Dropdowns */}
        <div className="flex items-center gap-6">
          {/* Style Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase text-white/30 tracking-wider font-medium">Style:</span>
            <select 
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className="bg-transparent text-[#d4c5b3] text-xs font-medium focus:outline-none cursor-pointer pr-2 border-r border-white/10"
            >
              <option value="all" className="bg-[#141c1a]">All</option>
              <option value="thuluth" className="bg-[#141c1a]">Thuluth</option>
              <option value="kufic" className="bg-[#141c1a]">Kufic</option>
              <option value="hurufiya" className="bg-[#141c1a]">Hurufiyya</option>
              <option value="minimalist" className="bg-[#141c1a]">Minimalist</option>
            </select>
          </div>

          {/* Price Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase text-white/30 tracking-wider font-medium">Sort:</span>
            <select 
              value={sortByPrice}
              onChange={(e) => setSortByPrice(e.target.value)}
              className="bg-transparent text-[#d4c5b3] text-xs font-medium focus:outline-none cursor-pointer"
            >
              <option value="default" className="bg-[#141c1a]">Default</option>
              <option value="lowHigh" className="bg-[#141c1a]">Price: Low-High</option>
              <option value="highLow" className="bg-[#141c1a]">Price: High-Low</option>
            </select>
          </div>
        </div>

      </div>

      {/* Main Grid Content */}
      <div className="flex-grow max-w-6xl mx-auto px-6 py-12 w-full">
        {loading ? (
          <div className="text-center py-20 uppercase tracking-[0.3em] text-[10px] opacity-50"> Loading collection... </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const isWishlisted = wishlistItems.some(item => item.id === product.id);
                const cartItem = cartItems.find(item => item.id === product.id);

                return (
                  <motion.div 
                    layout
                    key={product.id} 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#141c1a] border border-white/5 rounded-2xl overflow-hidden group hover:border-[#d4c5b3]/30 transition-all duration-500 relative flex flex-col justify-between"
                  >
                    {/* Image Box */}
                    <div className="relative w-full overflow-hidden rounded-t-2xl">
                      <button 
                        onClick={(e) => handleWishlist(e, product)} 
                        className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:scale-110 transition-all cursor-pointer"
                      >
                        <Heart size={18} fill={isWishlisted ? "#d4c5b3" : "none"} className={isWishlisted ? "text-[#d4c5b3]" : "text-white/50"} />
                      </button>

                      <div className="w-full aspect-[3/4] bg-[#121a18] flex justify-center items-center p-4 relative overflow-hidden">                    
                        <img src={product.image} alt={product.title} className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" />
                        
                        <div className="absolute inset-0 bg-black/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6 text-center z-10">
                          <h4 className="text-[#d4c5b3] font-serif text-lg tracking-wide mb-3"> {product.uniqueName || product.title} </h4>
                          <p className="text-white/80 text-sm leading-relaxed font-light line-clamp-4"> {product.description} </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Details */}
                    <div className="p-6 text-center mt-auto relative z-20">
                      <h3 className="text-white font-serif text-sm tracking-widest uppercase mb-2 line-clamp-1"> {product.title} </h3>
                      <p className="text-[#d4c5b3] text-lg font-light mb-6">₹{product.price}</p>

                     
                      {cartItem && user ? (
                        <div className="flex items-center justify-between border border-[#d4c5b3]/20 rounded-full px-4 py-2 bg-[#1a2421]">
                          <button onClick={() => handleQuantityChange(product, -1)} className="text-[#d4c5b3] hover:text-white transition cursor-pointer"> <Minus size={16} /> </button>
                          <motion.span key={cartItem.quantity} initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-sm"> {cartItem.quantity} </motion.span>
                          <button onClick={() => handleQuantityChange(product, 1)} className="text-[#d4c5b3] hover:text-white transition cursor-pointer"> <Plus size={16} /> </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAdd(product)}
                          className="w-full py-3 border border-[#d4c5b3]/20 text-[#d4c5b3] text-[10px] tracking-[0.2em] uppercase rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20"> 
            <p className="text-gray-500 italic">No products match your selected filters.</p> 
          </div>
        )}
      </div>

    </section>
  );
};

export default ProductPage;