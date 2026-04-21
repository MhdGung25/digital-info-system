import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export default function ReportUI() {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.report;

  const [formData, setFormData] = useState({ 
    title: '', 
    description: '',
    status: 'pending' 
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        title: editData.title || '',
        description: editData.description || '',
        status: editData.status || 'pending'
      });
    }
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('auth_token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      // Pastikan payload bersih sesuai kolom database
      const payload = {
        title: formData.title,
        description: formData.description,
        status: formData.status // Mengambil 'value' dari select
      };

      if (editData) {
        await axios.put(`http://127.0.0.1:8000/api/reports/${editData.id}`, payload, config);
        toast.success('Laporan diperbarui!');
      } else {
        await axios.post('http://127.0.0.1:8000/api/reports', payload, config);
        toast.success('Laporan terkirim!');
      }
      navigate('/laporan-list');
    } catch (error) {
      console.error("Submit error:", error.response?.data);
      toast.error(error.response?.data?.message || 'Gagal menyimpan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans text-gray-800">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate('/laporan-list')} className="mb-6 text-xs font-black uppercase text-gray-400">
          ← Kembali
        </button>

        <h1 className="text-3xl font-black mb-8 uppercase">
          {editData ? 'Perbaiki' : 'Buat'} <span className="text-blue-600">Laporan</span> 📝
        </h1>
        
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="mb-8">
            <label className="block text-gray-400 text-[10px] font-black uppercase mb-3">Judul Masalah</label>
            <input
              type="text"
              className="w-full p-5 bg-gray-50 rounded-2xl font-bold"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="mb-8">
            <label className="block text-gray-400 text-[10px] font-black uppercase mb-3">Deskripsi</label>
            <textarea
              className="w-full p-5 bg-gray-50 rounded-2xl h-40 font-medium"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="mb-10">
            <label className="block text-gray-400 text-[10px] font-black uppercase mb-3">Laporan Status</label>
            <select
  className="w-full p-5 bg-gray-50 rounded-2xl font-bold text-gray-700 appearance-none cursor-pointer"
  value={formData.status}
  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
>
  {/* Perhatikan 'value' di bawah ini: Harus huruf kecil semua, tanpa emoji */}
  <option value="pending">🟡 PENDING (Menunggu)</option>
  <option value="proses">🔵 PROSES (Sedang Dikerjakan)</option>
  <option value="selesai">🟢 SELESAI (Sudah Beres)</option>
</select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-blue-600 text-white font-black rounded-3xl uppercase tracking-widest text-sm shadow-xl"
          >
            {loading ? 'Memproses...' : editData ? 'Simpan Perubahan' : 'Kirim Sekarang'}
          </button>
        </form>
      </div>
    </div>
  );
}