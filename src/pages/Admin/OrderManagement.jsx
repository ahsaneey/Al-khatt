import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const OrderManagement = () => {
  const queryClient = useQueryClient();

  // 1. Fetch Orders from db.json
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/orders');
      return res.data;
    }
  });

  // 2. Delete Order Mutation
  const deleteOrderMutation = useMutation({
    mutationFn: (id) => axios.delete(`http://localhost:5000/orders/${id}`),
    onSuccess: () => queryClient.invalidateQueries(['orders']),
  });

  // ടോട്ടൽ പ്രൈസ് കാൽക്കുലേറ്റ് ചെയ്യാനുള്ള ഫങ്ക്ഷൻ (ഡാറ്റയിൽ നേരിട്ട് ഇല്ലെങ്കിൽ)
  const calculateTotal = (cartItems) => {
    if (!cartItems) return 0;
    return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  if (isLoading) return <div className="p-10 opacity-50 italic">Fetching orders...</div>;

  return (
    <div className="animate-fadeIn">
      <h2 className="text-xl text-[#d4c5b3] mb-8 italic font-serif">Recent Orders</h2>
      
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase opacity-40">
            <tr>
              <th className="p-5">Order ID</th>
              <th className="p-5">Customer</th>
              <th className="p-5">Items</th>
              <th className="p-5">Total</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Action</th>
            </tr>
          </thead>
         <tbody className="divide-y divide-white/5">
  {orders.length > 0 ? orders.map((order) => (
    <tr key={order.id} className="hover:bg-white/[0.02] transition-all group">
      <td className="p-5 font-mono text-[10px] opacity-70">#{order.id}</td>
      
      {/* 1. കസ്റ്റമറുടെ പേര് കാണിക്കുന്നു */}
      <td className="p-5 text-sm uppercase tracking-tighter">
        {order.name || order.userName || order.userEmail || "Guest User"}
      </td>

      {/* 2. ഓർഡർ ചെയ്ത ഐറ്റംസിന്റെ പേരുകൾ ഒരുമിച്ച് കാണിക്കുന്നു */}
      <td className="p-5 text-[11px] opacity-60 leading-relaxed max-w-[200px]">
        {order.cartItems && order.cartItems.length > 0 
          ? order.cartItems.map(item => item.name).join(", ") 
          : "No items listed"}
      </td>

      {/* 3. ടോട്ടൽ എമൗണ്ട് */}
      <td className="p-5 text-sm text-[#d4c5b3]">
        ₹{order.totalAmount || order.totalPrice || "0"}
      </td>

      <td className="p-5">
        <span className={`text-[9px] px-3 py-1 rounded-full border uppercase tracking-widest ${
          order.status === 'SUCCESS' || order.status === 'PAID'
          ? 'bg-green-500/10 text-green-500 border-green-500/20'
          : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
        }`}>
          {order.status || 'Pending'}
        </span>
      </td>

      <td className="p-5 text-right">
        <button 
          onClick={() => {
            if(window.confirm("Remove this order?")) 
              deleteOrderMutation.mutate(order.id)
          }}
          className="text-red-400 text-[10px] uppercase tracking-widest hover:underline"
        >
          Delete
        </button>
      </td>
    </tr>
  )) : (
    <tr><td colSpan="6" className="p-10 text-center opacity-30 italic text-sm">No orders found.</td></tr>
  )}
</tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;