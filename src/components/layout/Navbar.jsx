import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/authService";



export default function Navbar() {
  const navigate = useNavigate();
  
  

  const user = JSON.parse(localStorage.getItem("loggedUser"));

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-12 py-6 bg-white/5 backdrop-blur-md border-b border-white/10 z-50">
      
      {/* Logo */}
      <Link to="/" className="text-white font-serif tracking-widest text-2xl">
        Al-Khatt
      </Link>

      {/* Links */}
      <div className="flex gap-10 text-white uppercase text-[10px] tracking-[0.3em] items-center">

        {user ? (
          <>
            <span className="text-yellow-300 font-serif">
            </span>

            <button
              onClick={handleLogout}
              className="border border-red-400 text-red-300 px-4 py-1 rounded-full hover:bg-red-500 hover:text-white transition-all"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {/* Cart */}
        <button onClick={()=>navigate('/cart')}
        className="border border-white/30 px-4 py-1 rounded-full hover:bg-white hover:text-black transition-all">
          Cart (0)
        </button>
      </div>
    </nav>
  );
}