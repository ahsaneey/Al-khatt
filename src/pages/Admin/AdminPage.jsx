import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  Layers, 
  ShoppingBag, 
  Users, 
  MessageSquare, 
  LogOut 
} from 'lucide-react'; 

import AdminDashboard from './AdminDashboard'; 
import ProductManagement from './ProductManagement';
import OrderManagement from './OrderManagement';
import UserManagement from './UserManagement';
import MessageManagement from './MessageManagement';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} /> },
    { id: 'products', label: 'Inventory', icon: <Layers size={20} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={20} /> },
    { id: 'users', label: 'Customers', icon: <Users size={20} /> },
    { id: 'messages', label: 'Inquiries', icon: <MessageSquare size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    navigate('/login');
    window.location.reload();
};

  return (
    <div className="min-h-screen bg-[#0d1110] text-[#d4c5b3] flex">
      
     
      <aside className="w-20 md:w-24 bg-[#141c1a] border-r border-white/5 flex flex-col items-center justify-between py-8 z-50 fixed h-full">
        
        {/* Top: Admin Avatar / App Logo */}
        <div className="flex flex-col items-center gap-8 w-full">
          <div className="w-10 h-10 rounded-xl bg-[#d4c5b3]/10 flex items-center justify-center border border-[#d4c5b3]/20">
            <span className="font-serif text-lg font-bold text-[#d4c5b3]">A</span>
          </div>
          
          <div className="w-8 h-[1px] bg-white/10" />

          {/* Middle: Navigation Icons */}
          <nav className="flex flex-col gap-5 w-full px-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                className={`relative group p-3.5 rounded-2xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#d4c5b3] text-black shadow-[0_4px_20px_rgba(212,197,179,0.25)]'
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon}

                {/* Hover Tooltip Label */}
                <span className="absolute left-24 bg-[#141c1a] text-[#d4c5b3] text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity border border-white/5 shadow-xl whitespace-nowrap z-50">
                  {item.label}
                </span>
                
                {/* Active Indicator Dot */}
                {activeTab === item.id && (
                  <div className="absolute right-0 w-1 h-4 bg-black rounded-l-full md:hidden" />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom: Logout Action Button */}
        <div className="w-full px-3">
          <button
            onClick={handleLogout}
            title="Exit Workspace"
            className="w-full p-3.5 rounded-2xl text-red-400/60 hover:text-red-400 hover:bg-red-500/5 flex items-center justify-center transition-all cursor-pointer group relative"
          >
            <LogOut size={20} />
            <span className="absolute left-24 bg-[#141c1a] text-red-400 text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity border border-red-500/10 shadow-xl whitespace-nowrap z-50">
              Logout
            </span>
          </button>
        </div>

      </aside>

      {/* ─── RIGHT MAIN CONTENT AREA ─── */}
      <div className="flex-1 pl-20 md:pl-24 flex flex-col">
        
        {/* Top Glassmorphic Dashboard Navbar Bar */}
        <header className="w-full bg-[#0d1110]/80 backdrop-blur-md border-b border-white/5 px-8 py-5 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h1 className="text-xl font-serif tracking-wide text-[#d4c5b3] uppercase text-xs">
              {menuItems.find(item => item.id === activeTab)?.label} Workspace
            </h1>
          </div>
          
        </header>

        {/* Dynamic Page Component Render */}
        <main className="p-8 flex-grow">
          <div className="w-full h-full animate-[fadeIn_0.4s_ease-out]">
            {activeTab === 'dashboard' && <AdminDashboard />}
            {activeTab === 'products' && <ProductManagement />}
            {activeTab === 'orders' && <OrderManagement />}
            {activeTab === 'users' && <UserManagement />}
            {activeTab === 'messages' && <MessageManagement />}
          </div>
        </main>

      </div>

    </div>
  );
};

export default AdminPage;