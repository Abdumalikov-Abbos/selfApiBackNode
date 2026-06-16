import React, { useState } from 'react';
import { PlusCircle, RefreshCw } from 'lucide-react';


export default function ProductForm({ onProductAdd, onSeed, isActionLoading }) {
  const [formData, setFormData] = useState({ title: '', price: '', description: '', category: 'Elektronika' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) return alert("Nom va narx shart!");
    const res = await onProductAdd({ ...formData, price: Number(formData.price) });
    if(res.success) setFormData({ title: '', price: '', description: '', category: 'Elektronika' });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Yangi Mahsulot</h2>
        <button onClick={onSeed} disabled={isActionLoading} className="bg-indigo-50 text-indigo-600 text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-indigo-100">
          <RefreshCw className="w-3.5 h-3.5" /> Demo Yuklash (JSON)
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="Nomi" className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}/>
        <input type="number" placeholder="Narxi ($)" className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}/>
        <textarea placeholder="Tavsif..." className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm md:col-span-2" rows="2" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}/>
        <button type="submit" className="md:col-span-2 bg-blue-600 text-white font-bold p-2.5 rounded-lg text-sm flex items-center justify-center gap-1 hover:bg-blue-700">
          <PlusCircle className="w-4 h-4" /> Saqlash
        </button>
      </form>
    </div>
  );
}