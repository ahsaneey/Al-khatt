import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const OrderManagement = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // 1. Fetch Orders
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/orders');
      return res.data.reverse(); 
    }
  });

  // 2. Delete Order Mutation
  const deleteOrderMutation = useMutation({
    mutationFn: (id) => axios.delete(`http://localhost:5000/orders/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['orders']);
      setSelectedOrder(null);
    },
  });

  // 3. ⚡ UPDATE SHIPPING STATUS MUTATION
  const updateOrderPipelineMutation = useMutation({
    mutationFn: ({ id, updatedData }) => axios.put(`http://localhost:5000/orders/${id}`, updatedData),
    onSuccess: (res) => {
      queryClient.invalidateQueries(['orders']);
      setSelectedOrder(res.data); 
    }
  });

  const handlePipelineChange = (order, field, value) => {
    const updatedData = {
      ...order,
      [field]: value 
    };
    updateOrderPipelineMutation.mutate({ id: order.id, updatedData });
  };

  // 🔍 SEARCH FILTER (NO PAYMENT STATUS)
  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    return (
      order.id?.toString().toLowerCase().includes(term) ||
      (order.shippingStatus || 'Processing').toLowerCase().includes(term) ||
      (order.name || order.userName || order.customerDetails?.name)?.toLowerCase().includes(term)
    );
  });

  if (isLoading) return <div className="p-10 opacity-50 italic text-[#d4c5b3]">Loading Master Orders...</div>;

  return (
    <div className="animate-fadeIn space-y-6 text-white p-2">
      
      {/* 🔍 SEARCH BAR */}
      <div className="flex items-center justify-between gap-4 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl">
        <input
          type="text"
          placeholder="Search by ID, Name, or Shipping Status (e.g., Shipped)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md bg-white/5 border border-white/10 px-5 py-2.5 rounded-full outline-none focus:border-[#d4c5b3] text-xs tracking-wide"
        />
      </div>

      {/* MAIN TWO COLUMN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
    
        {/* LEFT COLUMN: ORDERS LIST TABLE */}
        <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden lg:col-span-2">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 text-[10px] uppercase opacity-40 tracking-wider">
              <tr>
                <th className="p-5">Order ID</th>
                <th className="p-5">Customer</th>
                <th className="p-5">Total Items</th>
                <th className="p-5">Shipping Status</th>
                <th className="p-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-white/90">
              {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-all">
                  <td className="p-5 font-mono text-[10px] text-emerald-400">#{order.id}</td>
                  <td className="p-5 font-medium">{order.customerDetails?.name || order.userName || "Guest"}</td>
                  
                
                  <td className="p-5 text-[#d4c5b3] font-mono">
                    {order.cartItems ? order.cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0) : 0} Qty
                  </td>

                  <td className="p-5">
                    <span className={`text-[9px] px-2 py-0.5 rounded border uppercase tracking-wider ${
                      order.shippingStatus === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                      order.shippingStatus === 'Shipped' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      order.shippingStatus === 'Out for Delivery' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                      'bg-orange-500/10 text-orange-400 border-orange-500/20'
                    }`}>
                      {order.shippingStatus || 'Processing'}
                    </span>
                  </td>

                  <td className="p-5 text-right space-x-3">
                    <button onClick={() => setSelectedOrder(order)} className="text-emerald-400 text-[10px] uppercase tracking-widest hover:underline">
                      Inspect 👁️
                    </button>
                    <button onClick={() => { if(window.confirm("Remove order?")) deleteOrderMutation.mutate(order.id) }} className="text-red-400 text-[10px] uppercase tracking-widest hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" className="p-10 text-center opacity-30 italic text-sm">No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-6 sticky top-6">
          <h4 className="text-[#d4c5b3] font-serif text-sm tracking-wide border-b border-white/5 pb-3 italic">Order Log & Logistics</h4>
          
          {selectedOrder ? (
            <div className="space-y-5 text-xs animate-fadeIn">
              
              {/* Shipping Address Box */}
              <div className="space-y-2">
                <p className="text-white/40 uppercase text-[9px] tracking-widest">Delivery Destination</p>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-1 text-white/90">
                  <p><span className="opacity-40">Name:</span> {selectedOrder.customerDetails?.name || selectedOrder.userName}</p>
                  <p><span className="opacity-40">Phone:</span> {selectedOrder.customerDetails?.phone || "N/A"}</p>
                  <p className="leading-relaxed"><span className="opacity-40">Address:</span> {selectedOrder.customerDetails?.address || "No address provided"}</p>
                </div>
              </div>

              {/* Items Summary */}
              <div className="space-y-2">
                <p className="text-white/40 uppercase text-[9px] tracking-widest">Package Items</p>
                <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                  {selectedOrder.cartItems?.map((item, i) => (
                    <p key={i} className="text-white/70 font-mono text-[11px]">• {item.name} (x{item.quantity})</p>
                  ))}
                </div>
              </div>

              {/* Shipping Dropdown Section */}
              <div className="border-t border-white/10 pt-4 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-white/40 uppercase text-[9px] tracking-widest">Update Shipping Dispatch</p>
                  <select
                    value={selectedOrder.shippingStatus || "Processing"}
                    onChange={(e) => handlePipelineChange(selectedOrder, "shippingStatus", e.target.value)}
                    className="w-full bg-[#141c1a] text-white border border-white/10 p-2.5 rounded-xl text-xs outline-none focus:border-[#d4c5b3] cursor-pointer"
                  >
                    <option value="Processing">⏳ Order Processing / Preparing</option>
                    <option value="Shipped">📦 Shipped / In Transit</option>
                    <option value="Out for Delivery">🛵 Out for Delivery</option>
                    <option value="Delivered">✅ Successfully Delivered</option>
                  </select>
                </div>
              </div>

            </div>
          ) : (
            <p className="text-white/40 italic text-xs text-center py-20">Select an order row to dispatch and track shipping stages.</p>
          )}
        </div>

      </div>

    </div>
  );
};

export default OrderManagement;