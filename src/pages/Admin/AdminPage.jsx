import React, { useState } from 'react';
import ProductManagement from './ProductManagement';
import OrderManagement from './OrderManagement';
import UserManagement from './UserManagement';
import MessageManagement from './MessageManagement';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('products');
  const tabs = [
    { id: 'products', label: 'Inventory' },
    { id: 'orders', label: 'Orders' },
    { id: 'users', label: 'Customers' },
    { id: 'messages', label: 'Inquiries' }
  ];

  return (
    <div className="min-h-screen bg-[#0d1110] text-[#d4c5b3] font-serif pt-20">
      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <nav className="lg:col-span-3 space-y-2">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} 
                className={`w-full text-left px-6 py-4 rounded-xl text-[10px] uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-[#d4c5b3] text-black' : 'bg-white/5 opacity-50 hover:opacity-100'}`}>
                {tab.label}
              </button>
            ))}
          </nav>
          <main className="lg:col-span-9 bg-[#141c1a] border border-white/5 rounded-[2.5rem] p-10 shadow-2xl">
            {activeTab === 'products' && <ProductManagement />}
            {activeTab === 'orders' && <OrderManagement />}
            {activeTab === 'users' && <UserManagement />}
            {activeTab === 'messages' && <MessageManagement />}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;