import { useState, useEffect, useCallback, useRef } from 'react';
import axiosInstance from '../api/axiosInstance'; //

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const isMounted = useRef(true);

  useEffect(() => {
    return () => { isMounted.current = false; };
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(prev => !prev ? true : prev);
    setError(null);
    try {
      const res = await axiosInstance.get('/products');
      if (isMounted.current) setProducts(res.data);
    } catch (err) {
      if (isMounted.current) setError(err.response?.data?.message || "Xatolik yuz berdi");
    } finally { 
      if (isMounted.current) setLoading(false); 
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const addProduct = async (data) => {
    try {
      const res = await axiosInstance.post('/products', data);
      setProducts(prev => [res.data, ...prev]);
      return { success: true };
    } catch (err) {
      setError("Qo'shishda xatolik");
      console.error(err);
      return { success: false };
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axiosInstance.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch (err) { setError("O'chirishda xatolik"); 
        console.error(err);
    }
  };

  const generateAIReview = async (id) => {
    try {
      const res = await axiosInstance.post(`/ai/generate-review/${id}`);
      setProducts(prev => prev.map(p => p._id === id ? { ...p, aiReview: res.data.aiReview } : p));
    } catch (err) { alert("AI xatolik berdi"); 
        console.error(err);
    }
  };

  const seedProducts = async () => {
    setLoading(true);
    try {
      await axiosInstance.get('/products/seed');
      await fetchProducts();
    } catch (err) { setError("Seed xatolik"); 
        console.error(err);
    }
    finally { setLoading(false); }
  };

  return { products, loading, error, clearError: () => setError(null), addProduct, deleteProduct, generateAIReview, seedProducts, refetch: fetchProducts };
}