import React, { useState } from 'react';
import { Trash2, Sparkles, Loader2, DollarSign } from 'lucide-react';

export default function ProductCard({ product, onDelete, onGenerateAI }) {
  const [aiLoading, setAiLoading] = useState(false);

  const handleAI = async () => {
    setAiLoading(true);
    await onGenerateAI(product._id);
    setAiLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative bg-slate-50 flex items-center justify-center overflow-hidden h-56 shrink-0">
        <img 
          src={product.image || "https://picsum.photos/400/400"} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-extrabold px-3 py-1.5 rounded-full shadow-sm border border-gray-100 uppercase tracking-wider">
          {product.category || "Umumiy"}
        </span>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-slate-900 text-base mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors" title={product.title}>
          {product.title}
        </h3>
        
        <div className="flex items-center text-blue-600 font-black text-xl mb-3">
          <DollarSign className="w-5 h-5 -mr-1 shrink-0" />
          <span>{product.price}</span>
        </div>

        <p className="text-slate-500 text-sm line-clamp-3 mb-5 flex-grow leading-relaxed">{product.description || "Tavsif berilmagan."}</p>
        
        {/* Gemini AI response wrapper [cite: 32] */}
        {product.aiReview && (
          <div className="bg-purple-50/70 border border-purple-100 p-4 rounded-2xl mb-5 text-sm text-purple-950 animate-fade-in relative">
             <Sparkles className="w-8 h-8 text-purple-200 absolute right-3 top-3 opacity-60" />
            <div className="flex items-center gap-1.5 font-bold text-purple-700 mb-2 relative z-10">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Gemini AI Copywriting:</span>
            </div>
            <p className="italic leading-relaxed text-gray-700 relative z-10">{product.aiReview}</p>
          </div>
        )}

        <div className="flex gap-3 pt-4 border-t border-slate-100 mt-auto">
          <button
            onClick={handleAI}
            disabled={aiLoading}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-sm shadow-blue-100"
          >
            {aiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {product.aiReview ? "Matnni Yangilash" : "AI Reklama Matni"}
          </button>

          <button
            onClick={() => onDelete(product._id)}
            className="bg-red-50 hover:bg-red-100 text-red-600 p-3 rounded-xl transition-colors shrink-0"
            title="O'chirish"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}