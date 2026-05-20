import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link,useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ChevronDown,User } from 'lucide-react'; 
import Logo from '../Logo'; 

const Navbar = () => {
  const navigate=useNavigate();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const user=JSON.parse(localStorage.getItem('customerUser'));

  const handleLogout = () => {
    localStorage.removeItem("customerUser");
    navigate("/login");
    window.location.reload(); 
  };

 return (
    <nav className="flex items-center justify-between px-8 py-4 bg-[#1a2421] text-white border-b border-white/5 sticky top-0 z-50">
      
      {/* 1. BRAND LOGO */}
      <Link to="/" className="group">
        <Logo className="h-10 md:h-12 w-auto transition-all duration-500 group-hover:brightness-125" />
      </Link>

      {/* 2. NAVIGATION LINKS */}
      <div className="hidden md:flex items-center gap-10">
        <Link to="/" className="text-[10px] uppercase tracking-[0.2em] hover:text-[#d4c5b3] transition-colors">
          Gallery
        </Link>

        {/* COLLECTIONS DROPDOWN */}
        <div className="relative group cursor-pointer py-2">
          <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] group-hover:text-[#d4c5b3] transition-colors">
            Collections <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
          </div>
          
          {/* Dropdown Menu */}
          <div className="absolute top-full left-0 bg-[#141c1a] border border-white/5 min-w-[220px] py-4 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 backdrop-blur-xl shadow-2xl">
            <div className="px-4 mb-2">
              <p className="text-[8px] text-[#d4c5b3]/40 tracking-[0.3em] uppercase">Browse by Category</p>
            </div>
            <Link to="/product/quran" className="block px-4 py-3 text-[9px] uppercase tracking-widest text-white/70 hover:text-[#d4c5b3] hover:bg-white/5 transition-all">
              Sacred Quranic Verses
            </Link>
            <Link to="/product/alphabet" className="block px-4 py-3 text-[9px] uppercase tracking-widest text-white/70 hover:text-[#d4c5b3] hover:bg-white/5 transition-all">
              Modern Alphabet Art
            </Link>
            <div className="mx-4 my-2 border-t border-white/5"></div>
            <Link to="/product/custom" className="block px-4 py-3 text-[9px] uppercase tracking-widest text-[#d4c5b3] hover:bg-[#d4c5b3] hover:text-black transition-all italic">
              Bespoke Commissions
            </Link>
          </div>
        </div>
        <Link to="/orders" className="text-[10px] uppercase tracking-[0.2em] hover:text-[#d4c5b3] transition-colors">Orders</Link>
       
      </div>

      {/* icons & auth */}
      <div className="flex items-center gap-4 md:gap-7">
        
        {/* wishlst */}
        <Link to="/wishlist" className="relative group p-1">
          <Heart 
            size={21} 
            strokeWidth={1.2} 
            className={`${wishlistItems.length > 0 ? "fill-[#d4c5b3] text-[#d4c5b3]" : "text-[#d4c5b3] group-hover:text-white"} transition-all duration-300`} 
          />
          {wishlistItems.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-white text-[#1a2421] text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full shadow-lg">
              {wishlistItems.length}
            </span>
          )}
        </Link>

        {/* crt */}
        <Link to="/cart" className="relative group p-1">
          <ShoppingBag 
            size={21} 
            strokeWidth={1.2} 
            className="text-[#d4c5b3] group-hover:text-white transition-colors" 
          />
          {totalQuantity > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#d4c5b3] text-[#1a2421] text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full animate-bounce shadow-lg">
              {totalQuantity}
            </span>
          )}
        </Link>

        {/* --- USER / LOGOUT LOGIC --- */}
        {user ? (
          <div className="flex items-center gap-3 ml-2 pl-4 border-l border-white/10">
            <div className="flex flex-col items-end">
              <span className="text-[#d4c5b3] font-serif italic text-[11px] tracking-wide leading-none">
                {user.name}
              </span>
              <button 
                onClick={handleLogout}
                className="text-[8px] uppercase tracking-[0.2em] text-white/30 hover:text-red-400 transition-colors mt-1"
              >
                Logout
              </button>
            </div>
            <div className="w-8 h-8 rounded-full border border-[#d4c5b3]/20 flex items-center justify-center bg-white/5">
              <User size={14} strokeWidth={1.5} className="text-[#d4c5b3]" />
            </div>
          </div>
        ) : (
          <Link 
            to="/login" 
            className="hidden sm:block text-[9px] uppercase tracking-widest border border-[#d4c5b3]/30 px-5 py-2 rounded-full hover:bg-[#d4c5b3] hover:text-black transition-all duration-500"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;