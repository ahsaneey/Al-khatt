import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/layout/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminProtectedRoute from "./pages/Admin/AdminProtectedRoute";

import ProductPage from "./components/home/ProductPage";
import CartPage from './pages/CartPage';
import Footer from "./components/layout/Footer";
import Orders from "./pages/Orders";
import { useDispatch } from "react-redux";
import { fetchCartFromServer } from "./redux/cartSlice";
import { fetchWishListFromServer } from "./redux/wishlistSlice";
import Wishlist from "./pages/WishList";
import AdminPage from "./pages/Admin/AdminPage";

import ContactUs from "./components/ContactUs";
import AboutPage from "./pages/About";
import FloatingCustomButton from "./components/FloatingCustomButtom";



function AppContent() {
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("customerUser"));
    if (user && user.id) {
      dispatch(fetchCartFromServer(user.id));
      dispatch(fetchWishListFromServer(user.id));
    }
  }, [dispatch]);

  const isAdminPage = location.pathname.startsWith("/admin");
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";
  const hideLayout = isAdminPage || isAuthPage;

  return (
    <div>
      {!hideLayout && <Navbar />}
      {!hideLayout && <FloatingCustomButton />}

      <main className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/product/:category" element={<ProductPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

         
          <Route element={<ProtectedRoute />}>
            <Route path="/wishlist" element={<Wishlist />} />  
            <Route path="/cart" element={<CartPage />} />
            <Route path="/orders" element={<Orders />} />
            
          
          </Route>  

          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
      
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar
        className="mt-10"
        toastClassName="bg-emerald-900 text-yellow-400 font-serif rounded-xl shadow-lg border border-yellow-500 px-4 py-3"
        bodyClassName="text-sm tracking-wide"
      />
    </Router>
  );
}

export default App;