import React from "react";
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


function App() {
  
  return (
    <div>
      <Router>
        <Navbar />
        <main className="min-h-screen bg-white">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<ProtectedRoute />} >
              <Route index element={<Home/>} />
           <Route path="/product/:category" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage/>}/>
             
              
             
    
              
            </Route>

          </Routes>
        </main>
        <Footer/>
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
