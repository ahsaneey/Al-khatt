import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const MessageManagement = () => {
  const queryClient = useQueryClient();
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['messages'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:5000/messages');
      return res.data.reverse();
    }
  });

  const deleteMsg = useMutation({
    mutationFn: (id) => axios.delete(`http://localhost:5000/messages/${id}`),
    onSuccess: () => queryClient.invalidateQueries(['messages'])
  });

  if (isLoading) return <div className="p-10 opacity-30 italic">Loading inquiries...</div>;

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-xl italic mb-6">Client Inquiries</h2>
      {messages.map((msg) => (
        <div key={msg.id} className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl group relative">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] px-3 py-1 bg-white/5 rounded-full uppercase tracking-widest">{msg.subject}</span>
              <h3 className="text-md mt-3 font-bold">{msg.name}</h3>
              <p className="text-xs opacity-40">{msg.email}</p>
            </div>
            <button onClick={() => deleteMsg.mutate(msg.id)} className="text-red-400 text-[10px] uppercase opacity-0 group-hover:opacity-100 transition-opacity">Delete</button>
          </div>
          <p className="mt-4 text-sm opacity-80 italic">"{msg.message}"</p>
          <p className="mt-4 text-[9px] opacity-20 uppercase tracking-tighter">{msg.date}</p>
        </div>
      ))}
    </div>
  );
};

export default MessageManagement;