import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { ShoppingBag, DollarSign, Package, Trash2 } from 'lucide-react';

const DashboardAnalytics = () => {
  
 
  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/products');
      return res.data;
    }
  });


  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/orders');
      return res.data;
    }
  });

  if (productsLoading || ordersLoading) {
    return <div className="text-[10px] uppercase tracking-widest text-[#d4c5b3] opacity-50 py-4">Calculating Studio Analytics...</div>;
  }

 
  

  const totalRevenue = orders
    .filter(order => order.status === 'SUCCESS')
    .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

 
  const activeProductsCount = products.filter(p => p.isDeleted !== true).length;

  
  const archivedProductsCount = products.filter(p => p.isDeleted === true).length;

 
  const totalOrdersCount = orders.length;

  return (
    <div className="space-y-6 mb-8 animate-fadeIn">
      
      {/* 📊 REAL ANALYTICS CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
      
        <div className="bg-gradient-to-br from-[#1c2a26] to-[#141c1a] border border-white/5 p-5 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <p className="text-white/40 uppercase text-[9px] tracking-widest font-medium">Total Revenue</p>
            <h3 className="text-xl font-serif text-emerald-400">₹{totalRevenue.toLocaleString('en-IN')}</h3>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <DollarSign size={18} />
          </div>
        </div>

     
        <div className="bg-gradient-to-br from-[#1c2a26] to-[#141c1a] border border-white/5 p-5 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <p className="text-white/40 uppercase text-[9px] tracking-widest font-medium">Total Orders</p>
            <h3 className="text-xl font-serif text-[#d4c5b3]">{totalOrdersCount} Orders</h3>
          </div>
          <div className="p-3 bg-[#d4c5b3]/10 rounded-xl text-[#d4c5b3]">
            <ShoppingBag size={18} />
          </div>
        </div>

   
        <div className="bg-gradient-to-br from-[#1c2a26] to-[#141c1a] border border-white/5 p-5 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <p className="text-white/40 uppercase text-[9px] tracking-widest font-medium">Active Gallery</p>
            <h3 className="text-xl font-serif text-blue-400">{activeProductsCount} Artworks</h3>
          </div>
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
            <Package size={18} />
          </div>
        </div>

  
        <div className="bg-gradient-to-br from-[#1c2a26] to-[#141c1a] border border-white/5 p-5 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <p className="text-white/40 uppercase text-[9px] tracking-widest font-medium">Archived Trash</p>
            <h3 className="text-xl font-serif text-red-400">{archivedProductsCount} Hidden</h3>
          </div>
          <div className="p-3 bg-red-500/10 rounded-xl text-red-400">
            <Trash2 size={18} />
          </div>
        </div>

      </div>

    </div>
  );
};

export default DashboardAnalytics;