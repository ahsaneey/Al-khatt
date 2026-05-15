import React, { useEffect, useState } from 'react';

const Orders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch("http://localhost:5000/orders")
      .then((res) => res.json())
      .then((data) => {
        setMyOrders(data.reverse());
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#1a2421] py-20 px-10 text-[#d4c5b3]">
      <h2 className="text-center font-serif text-3xl mb-12 tracking-widest uppercase italic">My Orders</h2>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {loading ? (
          <p className="text-center opacity-60 animate-pulse">Loading your collection...</p>
        ) : myOrders.length === 0 ? (
          <p className="text-center opacity-60">No orders found in your history.</p>
        ) : (
          myOrders.map((order) => (
            <div key={order.id} className="border border-white/10 p-6 rounded-2xl bg-black/20 backdrop-blur-sm">
              <div className="flex justify-between border-b border-white/5 pb-4 mb-4 items-center">
                <span className="text-[10px] uppercase tracking-widest opacity-50 font-mono">ID: {order.id}</span>
                <span className={`text-[9px] px-3 py-1 rounded-full border uppercase tracking-widest ${
                  order.status === 'SUCCESS' ? 'border-green-500/20 text-green-500 bg-green-500/5' : 'border-yellow-500/20 text-yellow-500 bg-yellow-500/5'
                }`}>
                  {order.status}
                </span>
              </div>
              
              {/* ശ്രദ്ധിക്കുക: 'items' എന്നതിന് പകരം 'cartItems' എന്ന് മാറ്റി */}
              {order.cartItems?.map((item, index) => (
                <div key={index} className="flex items-center gap-6 mb-4 group">
                  <img src={item.image} alt="" className="w-20 h-20 object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl" />
                  <div className="flex-1">
                    <h4 className="font-serif text-lg tracking-tight">{item.name}</h4>
                    <p className="text-[11px] opacity-40 uppercase tracking-widest mt-1">
                      Qty: {item.quantity} • Price: ₹{item.price}
                    </p>
                  </div>
                </div>
              ))}
              
              <div className="text-right pt-4 border-t border-white/5 mt-4">
                <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Total Investment</p>
                {/* 'total' എന്നതിന് പകരം 'totalAmount' എന്ന് മാറ്റി */}
                <span className="text-xl font-serif text-[#d4c5b3]">₹{order.totalAmount}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;