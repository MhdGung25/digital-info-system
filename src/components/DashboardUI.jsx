import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function DashboardUI() {
  const [stats, setStats] = useState({
    total_reports: 0,
    active_informations: 0,
    security_status: 'Stabil'
  });
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
  try {
    const token = localStorage.getItem('auth_token');
    const headers = { Authorization: `Bearer ${token}` };

    // PERBAIKAN: Hapus '/auth' dari URL dashboard-data
    const [resStats, resUser] = await Promise.all([
      axios.get('http://127.0.0.1:8000/api/dashboard-data', { headers }),
      axios.get('http://127.0.0.1:8000/api/user-profile', { headers })
    ]);

    // Sesuaikan path data: resStats.data.data
    const dataStats = resStats.data.data;
    setStats({
      total_reports: dataStats.total_reports,
      active_informations: dataStats.active_informations,
      security_status: dataStats.security_status
    });

    setFullName(resUser.data.name);
    setLoading(false);
  } catch (error) {
    console.error("Gagal sinkronisasi dashboard:", error);
    setLoading(false);
  }
};

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-gray-800 tracking-tighter leading-tight">
            Selamat Datang, <span className="text-blue-600">{fullName || 'Admin'}</span> ! 🚀
          </h1>
          <p className="text-gray-400 mt-2 text-lg font-medium">Sistem Informasi Digital.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Total Laporan</p>
            <h3 className="text-5xl font-black text-gray-800">{stats.total_reports}</h3>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Informasi Aktif</p>
            <h3 className="text-5xl font-black text-gray-800">{stats.active_informations}</h3>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Status Keamanan</p>
            <h3 className="text-4xl font-black text-green-600 uppercase">{stats.security_status}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}