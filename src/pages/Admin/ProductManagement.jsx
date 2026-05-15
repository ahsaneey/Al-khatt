import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = 'http://localhost:5000/products';

const ProductManagement = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', price: '', category: '', image: '' });

  const itemsPerPage = 5;

  // 1. Fetch Products
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await axios.get(API_URL);
      return res.data;
    }
  });

  // 2. Add Mutation
  const addMutation = useMutation({
    mutationFn: (newProduct) => axios.post(API_URL, newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      closeModal();
    }
  });

  // 3. Update Mutation
  const updateMutation = useMutation({
    mutationFn: (updatedProduct) => axios.put(`${API_URL}/${updatedProduct.id}`, updatedProduct),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      closeModal();
    }
  });

  // 4. Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => axios.delete(`${API_URL}/${id}`),
    onSuccess: () => queryClient.invalidateQueries(['products']),
  });

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({ name: '', price: '', category: '', image: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      updateMutation.mutate(formData);
    } else {
      addMutation.mutate(formData);
    }
  };

  if (isLoading) return <div className="p-10 opacity-50">Loading Inventory...</div>;

  const currentItems = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl text-[#d4c5b3] italic font-serif">Studio Inventory</h2>
        <button 
          onClick={() => openModal()}
          className="bg-[#d4c5b3] text-black px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all"
        >
          Add New Piece
        </button>
      </div>

      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase opacity-40">
            <tr>
              <th className="p-5">Artwork</th>
              <th className="p-5">Price</th>
              <th className="p-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {currentItems.map((p) => (
              <tr key={p.id} className="hover:bg-white/[0.02] transition-all group">
                <td className="p-5 flex items-center gap-4">
                  <img src={p.image || 'https://via.placeholder.com/50'} className="w-12 h-12 rounded object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                  <span className="text-sm font-medium">{p.name}</span>
                </td>
                <td className="p-5 text-sm text-[#d4c5b3]">₹{p.price}</td>
                <td className="p-5 text-right space-x-6">
                  <button onClick={() => openModal(p)} className="text-blue-400 text-[10px] uppercase tracking-widest hover:underline">Edit</button>
                  <button onClick={() => deleteMutation.mutate(p.id)} className="text-red-400 text-[10px] uppercase tracking-widest hover:underline">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- ADD/EDIT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a2421] border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h3 className="text-[#d4c5b3] text-xl mb-6 font-serif uppercase tracking-widest">
              {editingProduct ? 'Edit Artwork' : 'New Artwork'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" placeholder="Product Name" required
                className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4c5b3] text-sm"
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="number" placeholder="Price (₹)" required
                className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4c5b3] text-sm"
                value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
              <input 
                type="text" placeholder="Image URL" required
                className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4c5b3] text-sm"
                value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
              <div className="flex gap-4 mt-8">
                <button type="button" onClick={closeModal} className="flex-1 text-xs opacity-50 uppercase tracking-widest">Cancel</button>
                <button type="submit" className="flex-1 bg-[#d4c5b3] text-black py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest">
                  {editingProduct ? 'Update Piece' : 'Add to Collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;