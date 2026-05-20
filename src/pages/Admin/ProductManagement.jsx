import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = 'http://localhost:5000/products';

const ProductManagement = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleted, setShowDeleted] = useState(false); 

  // Form State
  const [formData, setFormData] = useState({ name: '', price: '', category: '', image: '', isDeleted: false });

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
    mutationFn: (newProduct) => axios.post(API_URL, { ...newProduct, isDeleted: false }),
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

  // delete mutation
  const softDeleteMutation = useMutation({
    mutationFn: (product) => axios.put(`${API_URL}/${product.id}`, { ...product, isDeleted: true }),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      alert("Artwork moved to Archive Trash! 📦");
    }
  });

  
  const restoreMutation = useMutation({
    mutationFn: (product) => axios.put(`${API_URL}/${product.id}`, { ...product, isDeleted: false }),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      alert("Artwork successfully restored to Studio! 🎉");
    }
  });

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({ name: '', price: '', category: '', image: '', isDeleted: false });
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

  if (isLoading) return <div className="p-10 opacity-50 text-[#d4c5b3] italic">Loading Studio Inventory...</div>;

 
  const filteredProducts = products
    .filter((p) => (showDeleted ? p.isDeleted === true : !p.isDeleted))
    .filter((p) => {
      const term = searchTerm.toLowerCase();
      return (
        p.name?.toLowerCase().includes(term) ||
        p.id?.toString().toLowerCase().includes(term)
      );
    });

  const currentItems = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <div className="relative space-y-6">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-xl text-[#d4c5b3] italic font-serif">Studio Inventory Management</h2>
        <button 
          onClick={() => openModal()}
          className="bg-[#d4c5b3] text-black px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all whitespace-nowrap"
        >
          Add New Piece
        </button>
      </div>

 
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl">
        {/* Search Bar Input */}
        <input
          type="text"
          placeholder="Search art piece by name or SKU..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          className="w-full max-w-sm bg-white/5 border border-white/10 px-5 py-2.5 rounded-full outline-none focus:border-[#d4c5b3] text-xs text-white"
        />

    
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => { setShowDeleted(false); setCurrentPage(1); }}
            className={`flex-1 md:flex-none px-4 py-2 text-[10px] uppercase tracking-wider font-bold rounded-xl transition-all ${
              !showDeleted ? "bg-[#d4c5b3] text-black" : "bg-white/5 border border-white/10 text-white/60"
            }`}
          >
            Active Gallery ({products.filter(p => !p.isDeleted).length})
          </button>
          <button
            onClick={() => { setShowDeleted(true); setCurrentPage(1); }}
            className={`flex-1 md:flex-none px-4 py-2 text-[10px] uppercase tracking-wider font-bold rounded-xl transition-all ${
              showDeleted ? "bg-red-500 text-white" : "bg-white/5 border border-white/10 text-white/60 hover:text-red-400"
            }`}
          >
            Archived Trash ({products.filter(p => p.isDeleted).length})
          </button>
        </div>
      </div>

      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase opacity-40">
            <tr>
              <th className="p-5">Artwork</th>
              <th className="p-5">SKU ID</th>
              <th className="p-5">Price</th>
              <th className="p-5 text-right">Pipeline Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-white/90">
            {currentItems.length > 0 ? currentItems.map((p) => (
              <tr key={p.id} className="hover:bg-white/[0.02] transition-all group">
                <td className="p-5 flex items-center gap-4">
                  <img 
                    src={p.image || 'https://via.placeholder.com/50'} 
                    className={`w-12 h-12 rounded object-cover border border-white/5 transition-all ${p.isDeleted ? 'grayscale opacity-40' : 'grayscale group-hover:grayscale-0'}`} 
                    alt="" 
                  />
                  <span className={`text-sm font-medium ${p.isDeleted ? 'line-through opacity-40' : ''}`}>{p.name}</span>
                </td>
                <td className="p-5 font-mono text-[10px] opacity-50">#SKU-{p.id}</td>
                <td className="p-5 text-sm text-[#d4c5b3]">₹{p.price}</td>
                <td className="p-5 text-right space-x-6">
                  {p.isDeleted ? (
                  
                    <button 
                      onClick={() => restoreMutation.mutate(p)} 
                      className="text-green-400 text-[10px] uppercase tracking-widest hover:underline font-bold"
                    >
                      Restore 🔄
                    </button>
                  ) : (
                   
                    <>
                      <button onClick={() => openModal(p)} className="text-blue-400 text-[10px] uppercase tracking-widest hover:underline">Edit</button>
                      <button 
                        onClick={() => { if(window.confirm(`Archive "${p.name}"? This hides it from clients.`)) softDeleteMutation.mutate(p) }} 
                        className="text-red-400 text-[10px] uppercase tracking-widest hover:underline"
                      >
                        Remove
                      </button>
                    </>
                  )}
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" className="p-12 text-center opacity-30 italic text-sm">
                  {showDeleted ? "No archived assets in trash." : "No matching artworks found in stock."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

   
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 pt-2">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] uppercase tracking-wider disabled:opacity-20 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          <span className="text-[10px] uppercase tracking-widest text-white/50">
            Page {currentPage} of {totalPages}
          </span>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] uppercase tracking-wider disabled:opacity-20 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}

    
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a2421] border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h3 className="text-[#d4c5b3] text-xl mb-6 font-serif uppercase tracking-widest">
              {editingProduct ? 'Edit Artwork Parameters' : 'Deploy New Artwork'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" placeholder="Product Name" required
                className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4c5b3] text-sm text-white"
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="number" placeholder="Price (₹)" required
                className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4c5b3] text-sm text-white"
                value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
              <input 
                type="text" placeholder="Image URL" required
                className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4c5b3] text-sm text-white"
                value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
              <div className="flex gap-4 mt-8">
                <button type="button" onClick={closeModal} className="flex-1 text-xs opacity-50 uppercase tracking-widest text-white">Cancel</button>
                <button type="submit" className="flex-1 bg-[#d4c5b3] text-black py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest">
                  {editingProduct ? 'Update Parameters' : 'Publish Asset'}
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