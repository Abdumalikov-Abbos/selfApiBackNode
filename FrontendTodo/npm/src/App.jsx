import React from 'react';
import { useProducts } from './hooks/useProducts';
import ProductForm from './components/product/ProductForm';
import ProductCard from './components/product/ProductCard';
import Loader from './components/common/Loader';
import ErrorAlert from './components/common/ErrorAlert';
// Xato bergan Facebook, Instagram, Twitter bu yerdan olib tashlandi
import { ShoppingBag, RefreshCw, Mail, Phone, MapPin } from 'lucide-react';

export default function App() {
  const {
    products,
    loading,
    error,
    clearError,
    addProduct,
    deleteProduct,
    generateAIReview,
    seedProducts,
    refetch
  } = useProducts();

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      {/* Navbar qismi */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md shadow-blue-100">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black text-gray-900 tracking-tight">
                GEMINI <span className="text-blue-600">MARKET</span> <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full ml-1 relative -top-2">PRO</span>
              </span>
              <p className="text-[11px] text-gray-400 font-bold tracking-wider uppercase">Advanced AI E-commerce platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={refetch} 
              className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              title="Yangilash"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <div className="bg-slate-100 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 border border-slate-200">
              Jami: <span className="text-blue-600 font-extrabold text-base">{products ? products.length : 0} ta</span> mahsulot
            </div>
          </div>
        </div>
      </header>

      {/* Asosiy Arena */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 flex-grow">
        <ErrorAlert message={error} onClose={clearError} />

        <ProductForm 
          onProductAdd={addProduct} 
          onSeed={seedProducts} 
          isActionLoading={loading} 
        />

        {loading && (!products || products.length === 0) ? (
          <Loader message="Mahsulotlar ombordan yuklanmoqda..." />
        ) : (!products || products.length === 0) ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200 p-10 shadow-inner">
            <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h3 className="text-gray-900 font-bold text-lg">Hozircha mahsulotlar mavjud emas</h3>
            <p className="text-gray-400 text-sm mt-1.5 max-w-sm mx-auto leading-relaxed">
              Yuqoridagi formani to'ldiring yoki "Demo Yuklash" tugmasi orqali ma'lumotlarni yuklang.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products && products.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
                onDelete={deleteProduct}
                onGenerateAI={generateAIReview}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer qismi - Ikonkalar SVG ga almashtirildi */}
      <footer className="bg-slate-900 text-slate-300 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-3 rounded-xl">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                GEMINI <span className="text-blue-500">MARKET</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">Kelajak texnologiyalari bilan jihozlangan eng zamonaviy savdo platformasi.</p>
             
             {/* Lucide o'rniga toza inline SVG ishlashga o'tkazildi (Mutloq xavfsiz) */}
             <div className="flex items-center gap-4 pt-2">
                <a href="#" className="text-slate-500 hover:text-white transition-colors" title="Facebook">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                </a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors" title="Instagram">
                  <svg className="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors" title="Twitter">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
             </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-white mb-2 text-lg">Tezkor Linklar</h4>
            <a href="#" className="text-sm hover:text-blue-400 transition-colors">Bosh sahifa</a>
            <a href="#" className="text-sm hover:text-blue-400 transition-colors">Mahsulotlar</a>
          </div>

          <div className="flex flex-col gap-3">
             <h4 className="font-bold text-white mb-2 text-lg">Kategoriyalar</h4>
             <a href="#" className="text-sm hover:text-blue-400 transition-colors">Elektronika</a>
             <a href="#" className="text-sm hover:text-blue-400 transition-colors">Kiyim-kechak</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-white mb-2 text-lg">Bog'lanish</h4>
            <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Toshkent sh., Yunusobod tumani</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+998 90 123 45 67</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-800 text-center text-xs text-slate-500">
            &copy; 2026 Gemini Market Pro. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    </div>
  );
}