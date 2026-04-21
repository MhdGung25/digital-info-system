import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function ReportListUI() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 1. Fungsi Fetch Data dari Laravel
  const fetchReports = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('auth_token');
      const res = await axios.get('http://127.0.0.1:8000/api/reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Sinkronisasi: Backend mengirim { status: 'success', data: [...] }
      if (res.data && res.data.data) {
        setReports(res.data.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Gagal sinkronisasi data dengan server");
    } finally {
      setLoading(false);
    }
  };

  // 2. Fungsi Hapus Laporan
  const handleDelete = async (id) => {
    if (!window.confirm("Hapus laporan ini secara permanen?")) return;
    
    try {
      const token = localStorage.getItem('auth_token');
      await axios.delete(`http://127.0.0.1:8000/api/reports/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success("Laporan berhasil dihapus");
      // Update state lokal agar lebih cepat tanpa reload (Optimistic UI)
      setReports(reports.filter(item => item.id !== id));
    } catch (error) {
      toast.error("Server menolak penghapusan laporan");
    }
  };

  // 3. Fungsi Edit (Kirim data objek ke halaman Form)
  const handleEdit = (report) => {
    // Pastikan rute '/laporan' adalah tempat ReportUI.jsx berada
    navigate('/laporan', { state: { report } });
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tighter uppercase">
              Riwayat <span className="text-blue-600">Laporan</span> 📂
            </h1>
            <p className="text-gray-400 text-xs font-bold mt-1 tracking-widest uppercase">
              Sistem Informasi Digital 
            </p>
          </div>
          
          <button 
            onClick={() => navigate('/laporan')}
            className="bg-blue-600 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-95"
          >
            + Buat Laporan Baru
          </button>
        </div>

        {/* Content Section */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400 font-black text-[10px] tracking-widest uppercase">Menghubungkan ke Database...</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {reports.length > 0 ? (
              reports.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {/* Badge Status - Sesuai ENUM Backend: pending, proses, selesai */}
                      <span className={`text-[9px] font-black uppercase px-4 py-1.5 rounded-full tracking-widest border ${
                        item.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                        item.status === 'proses' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        'bg-green-50 text-green-600 border-green-100'
                      }`}>
                        {item.status}
                      </span>
                      <span className="text-[10px] text-gray-300 font-bold tracking-tighter uppercase">
                        ID: #{item.id} • {new Date(item.created_at).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    
                    <h4 className="text-xl font-black text-gray-800 mb-2 tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                    <button 
                      onClick={() => handleEdit(item)}
                      className="flex-1 md:flex-none p-4 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all"
                      title="Edit Laporan"
                    >
                      <span className="md:hidden text-[10px] font-black uppercase mr-2">Edit</span>
                      ✏️
                    </button>
                    
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 md:flex-none p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all"
                      title="Hapus Laporan"
                    >
                      <span className="md:hidden text-[10px] font-black uppercase mr-2">Hapus</span>
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-24 bg-gray-100/50 rounded-[3rem] border-2 border-dashed border-gray-200">
                <div className="text-4xl mb-4">📭</div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs">
                  Belum ada riwayat laporan yang ditemukan.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}