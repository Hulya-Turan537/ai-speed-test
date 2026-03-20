'use client' 

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  // 1. Değişkenlerimizi (State) tanımlıyoruz
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Genel');
  const [loading, setLoading] = useState(false);

 // 2. Kaydetme Fonksiyonu
  const handleSave = async () => {
    if (!title || !content) {
      alert("Lütfen tüm alanları doldurun!");
      return;
    }

    setLoading(true); 

    
    const { data, error } = await supabase
      .from('prompts') 
      .insert([
        { 
          title: title, 
          content: content, 
          category: category 
        }
      ]);

    if (error) {
      console.error("Hata:", error);
      alert("Bir hata oluştu: " + error.message);
    } else {
      alert("Başarıyla kaydedildi!");
      
      setTitle('');
      setContent('');
    }

    setLoading(false); 
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-blue-600">AI Prompt Kayıt Sistemi</h1>
      
      <div className="space-y-4 bg-gray-50 p-6 rounded-lg shadow-md">
        {/* Başlık */}
        <div>
          <label className="block font-semibold mb-1">Prompt Başlığı</label>
          <input 
            type="text"
            className="w-full p-2 border rounded"
            placeholder="Örn: Python Veri Analizi"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Kategori */}
        <div>
          <label className="block font-semibold mb-1">Kategori</label>
          <select 
            className="w-full p-2 border rounded"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Yazılım">Yazılım</option>
            <option value="Tasarım">Tasarım</option>
            <option value="Pazarlama">Pazarlama</option>
            <option value="Genel">Genel</option>
          </select>
        </div>

        {/* İçerik */}
        <div>
          <label className="block font-semibold mb-1">Prompt İçeriği</label>
          <textarea 
            className="w-full p-2 border rounded h-32"
            placeholder="AI'ya vereceğiniz talimatı buraya yazın..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <button 
           onClick={handleSave}
          disabled={loading}
          className={`w-full text-white py-3 rounded font-bold transition ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loading ? 'Kaydediliyor...' : 'Veritabanına Kaydet'}
       </button>

        
      </div>
    </div>
  );
}