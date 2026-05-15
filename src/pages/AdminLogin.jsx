import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`http://localhost:5000/users?email=${email}`);
      const admin = res.data[0];

      if (admin && admin.password === password) {
        localStorage.setItem('adminToken', 'true');
        localStorage.setItem('user', JSON.stringify(admin));
        navigate('/admin');
      } else {
        alert("Invalid Email or Password!");
      }
    } catch (err) {
      alert("Server Error. Please check if JSON server is running.");
    }
  };

  return (
    <div className="h-screen bg-[#1a2421] flex items-center justify-center font-serif text-white">
      <form onSubmit={handleLogin} className="bg-white/5 p-10 rounded-2xl border border-white/10 w-96 text-center shadow-2xl">
        <h2 className="text-3xl mb-8 text-[#d4c5b3] tracking-widest">AL-KHATT ADMIN</h2>
        <input 
          type="email" placeholder="Admin Email" 
          className="w-full bg-black/20 p-3 mb-4 rounded border border-white/10 outline-none focus:border-[#d4c5b3]"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input 
          type="password" placeholder="Password" 
          className="w-full bg-black/20 p-3 mb-6 rounded border border-white/10 outline-none focus:border-[#d4c5b3]"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full bg-[#d4c5b3] text-black py-3 rounded font-bold uppercase tracking-widest hover:bg-[#c4b5a3] transition-all">
          Login to Dashboard
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;