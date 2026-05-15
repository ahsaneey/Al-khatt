import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/layout/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProtectedRoute from "./routes/ProtectedRoute";
import ProductPage from "./components/home/ProductPage";
import CartPage from './pages/CartPage'
import Footer from "./components/layout/Footer";
import Orders from "./pages/Orders";
import { useDispatch } from "react-redux";
import { fetchCartFromServer } from "./redux/cartSlice";
import { fetchWishListFromServer } from "./redux/wishlistSlice";
import Wishlist from "./pages/WishList";
import AdminPage from "./pages/Admin/AdminPage";
import AdminLogin from "./pages/AdminLogin";
import ContactUs from "./components/ContactUs";
import AboutPage from "./pages/About";
import FloatingCustomButton from "./components/FloatingCustomButtom";



function App() {
  const dispatch=useDispatch();

  useEffect(()=>{
    const user=JSON.parse(localStorage.getItem("user"))

    if(user && user.id){
      dispatch(fetchCartFromServer(user.id));
      dispatch(fetchWishListFromServer(user.id));
    }
  },[dispatch])
  return (
    <div>
      <Router>
        <Navbar />
        <FloatingCustomButton/>
        <main className="min-h-screen bg-white">
          <Routes>
           
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/about" element={<AboutPage/>}/>
            <Route path="/product/:category" element={<ProductPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/admin-login" element={<AdminLogin />} />

           
            <Route element={<ProtectedRoute />}>
              <Route path="/wishlist" element={<Wishlist />} />  
              <Route path="/cart" element={<CartPage />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/admin" element={<AdminPage />} />
      
            </Route>
          </Routes>
        </main>
        <Footer />
      </Router>
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar
        className="mt-10"
        toastClassName="bg-emerald-900 text-yellow-400 font-serif rounded-xl shadow-lg border border-yellow-500 px-4 py-3"
        bodyClassName="text-sm tracking-wide"
      />
    </div>
  );
}
export default App;