import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = 'http://localhost:5000/users';

const UserManagement = () => {
  const queryClient = useQueryClient();

  // 1. Fetch Users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await axios.get(API_URL);
      // അഡ്മിൻ അല്ലാത്ത സാധാരണ യൂസർമാരെ മാത്രം കാണിക്കാൻ (Optional)
      return res.data.filter(user => user.role !== 'admin');
    }
  });

  // 2. Toggle Block Status Mutation
  const toggleBlockMutation = useMutation({
    mutationFn: (user) => {
      const updatedUser = { ...user, isBlocked: !user.isBlocked };
      return axios.put(`${API_URL}/${user.id}`, updatedUser);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
    }
  });

  if (isLoading) return <div className="p-10 opacity-50 italic">Accessing database...</div>;

  return (
    <div className="animate-fadeIn">
      <h2 className="text-xl text-[#d4c5b3] mb-8 italic font-serif">Studio Members</h2>
      
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase opacity-40">
            <tr>
              <th className="p-5">Name</th>
              <th className="p-5">Email</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-white/[0.02] transition-all group">
                <td className="p-5 text-sm">{user.name || "N/A"}</td>
                <td className="p-5 text-sm opacity-60">{user.email}</td>
                <td className="p-5">
                  <span className={`text-[9px] px-3 py-1 rounded-full border uppercase tracking-widest ${
                    user.isBlocked 
                    ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                    : 'bg-green-500/10 text-green-500 border-green-500/20'
                  }`}>
                    {user.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td className="p-5 text-right">
                  <button 
                    onClick={() => toggleBlockMutation.mutate(user)}
                    className={`text-[10px] uppercase tracking-widest hover:underline ${
                      user.isBlocked ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {user.isBlocked ? 'Unblock' : 'Block User'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="p-20 text-center opacity-30 italic">No registered members found.</div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;