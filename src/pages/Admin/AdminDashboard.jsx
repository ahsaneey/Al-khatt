import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line 
} from 'recharts';
import { ShoppingBag, Package, TrendingUp, TrendingDown, User, Search } from 'lucide-react';

const AdminDashboard = () => {

  const [searchQuery, setSearchQuery] = useState('');
  
  // 📦 1. FETCH REAL PRODUCTS
  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/products');
      return res.data;
    }
  });

  // 🛒 2. FETCH REAL ORDERS
  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/orders');
      return res.data;
    }
  });

  if (productsLoading || ordersLoading) {
    return (
      <div className="w-full bg-[#0a0f0e] p-20 text-center rounded-3xl border border-white/5 text-[#d4c5b3] text-xs uppercase tracking-widest opacity-60">
        Syncing Live Studio Database...
      </div>
    );
  }

  
  const filteredOrders = orders.filter(order => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    const customerName = (order.customerDetails?.name || order.userName || '').toLowerCase();
    const orderId = (order.id || '').toLowerCase();
    
    const orderDate = order.date ? new Date(order.date) : null;
    const monthName = orderDate ? orderDate.toLocaleString('en-US', { month: 'short' }).toLowerCase() : '';
    const fullMonthName = orderDate ? orderDate.toLocaleString('en-US', { month: 'long' }).toLowerCase() : '';
    
   
    return customerName.includes(query) || 
           orderId.includes(query) || 
           monthName.includes(query) || 
           fullMonthName.includes(query);
  });

  
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  let totalOrdersCount = filteredOrders.length;
  let currentMonthOrders = 0;
  let prevMonthOrders = 0;

  filteredOrders.forEach(order => {
    const orderDate = order.date ? new Date(order.date) : new Date();
    const oMonth = orderDate.getMonth();
    const oYear = orderDate.getFullYear();

    if (oMonth === currentMonth && oYear === currentYear) currentMonthOrders++;
    if (oMonth === prevMonth && oYear === prevMonthYear) prevMonthOrders++;
  });


  const orderGrowth = prevMonthOrders > 0 ? ((currentMonthOrders - prevMonthOrders) / prevMonthOrders) * 100 : (currentMonthOrders > 0 ? 100 : 0);
  const activeProductsCount = products.filter(p => !p.isDeleted).length;

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const yearlyChartData = monthNames.map((name, index) => {
    let totalAttemptedOrders = 0;

    filteredOrders.forEach(order => {
      const orderDate = order.date ? new Date(order.date) : new Date();
      if (orderDate.getMonth() === index && orderDate.getFullYear() === currentYear) {
        totalAttemptedOrders += 1;
      }
    });

    return { name, Orders: totalAttemptedOrders };
  });

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const last7DaysData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayName = daysOfWeek[d.getDay()];

    let dayOrders = 0;

    filteredOrders.forEach(order => {
      const orderDate = order.date ? new Date(order.date) : null;
      if (orderDate && orderDate.toDateString() === d.toDateString()) {
        dayOrders++;
      }
    });

    return { name: dayName, Orders: dayOrders };
  });

  return (
    <div className="w-full min-h-screen bg-[#0a0f0e] text-white p-4 sm:p-6 space-y-6 animate-fadeIn font-sans">
      
      {/* 🔍 TOP INTERACTIVE SEARCH BAR */}
      <div className="w-full flex justify-start items-center">
        <div className="relative w-full max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-white/30">
            <Search size={16} />
          </span>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search analytics by  Month, or Name..." 
            className="w-full bg-[#111817] border border-white/5 pl-10 pr-4 py-2 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500/50 placeholder-white/20 transition-all"
          />
        </div>
      </div>

      {/* TWO COLUMN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        
        {/* LEFT 3 COLUMNS */}
        <div className="xl:col-span-3 space-y-6">
          
          {/* TOP CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#111817] border border-white/5 p-5 rounded-2xl flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-white">{activeProductsCount}</h3>
                <p className="text-white/40 text-[11px] font-medium tracking-wide">Live Catalog Artworks</p>
              </div>
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <Package size={18} />
              </div>
            </div>

            <div className="bg-[#111817] border border-white/5 p-5 rounded-2xl flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-yellow-500">{totalOrdersCount}</h3>
                <p className="text-white/40 text-[11px] font-medium tracking-wide">Total Received Orders</p>
              </div>
              <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-500">
                <ShoppingBag size={18} />
              </div>
            </div>
          </div>

          {/* 12 MONTHS ORDERS GRAPH */}
          <div className="bg-[#111817] border border-white/5 p-6 rounded-3xl space-y-4">
            <div>
              <h4 className="text-white font-semibold text-base tracking-wide">Order Distribution</h4>
              <p className="text-[10px] text-white/30 uppercase tracking-widest">Monthly Order Volume across {currentYear}</p>
            </div>

            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yearlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={11} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#111817", borderColor: "rgba(255,255,255,0.1)", borderRadius: "12px" }}
                    itemStyle={{ color: "#fff" }}
                  />
                  <Bar dataKey="Orders" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={12} name="Total Orders" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

         
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 bg-[#111817] border border-white/5 p-6 rounded-3xl space-y-4">
              <div>
                <h4 className="text-white font-semibold text-base">Live Traffic</h4>
                <p className="text-[10px] text-white/30 uppercase tracking-widest font-medium">Daily Order Flow (Last 7 Days)</p>
              </div>
              <div className="w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={last7DaysData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.15)" fontSize={10} tickLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.15)" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: "#111817", border: "none", borderRadius: "8px" }} />
                    <Line type="monotone" dataKey="Orders" stroke="#eab308" strokeWidth={2.5} dot={true} name="Orders" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#111817] border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
              <p className="text-white/40 uppercase text-[9px] tracking-widest font-bold">Performance Overview</p>
              
              <div className="bg-white/5 p-6 rounded-xl text-center my-auto">
                <h5 className="text-[10px] text-white/40 uppercase tracking-wider">Orders Growth</h5>
                <p className={`text-xl font-bold flex items-center justify-center gap-1 mt-2 ${orderGrowth >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {orderGrowth >= 0 ? <TrendingUp size={16}/> : <TrendingDown size={16}/>}
                  {orderGrowth >= 0 ? `+${orderGrowth.toFixed(1)}%` : `${orderGrowth.toFixed(1)}%`}
                </p>
              </div>

              <div className="space-y-2 text-[11px]">
                <div className="flex justify-between text-white/60">
                  <span>Current Month Share</span>
                  <span className="text-indigo-400 font-mono">
                    {totalOrdersCount > 0 ? Math.round((currentMonthOrders / totalOrdersCount) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-500" 
                    style={{ width: `${totalOrdersCount > 0 ? Math.min((currentMonthOrders / totalOrdersCount) * 100, 100) : 0}%` }}
                  />
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          <div className="bg-[#111817] border border-white/5 p-6 rounded-3xl text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-yellow-500 rounded-full mx-auto flex items-center justify-center text-white font-bold text-lg shadow-xl">
              <User size={24} />
            </div>
            <div>
              <h4 className="text-white font-medium text-base">Studio Master Admin</h4>
              <p className="text-[#d4c5b3] text-[10px] font-mono tracking-widest uppercase mt-0.5">Order Matrix Control</p>
            </div>
            
            <div className="border-t border-white/5 pt-4 text-center">
              <span className="text-[9px] text-white/30 block uppercase tracking-wider">Total Handled Invoices</span>
              <span className="text-base font-bold text-[#eab308] mt-1 block">{filteredOrders.length} Orders</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;