import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const Informasi = () => {
    const [informations, setInformations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    
    // Mengambil data user dari localStorage (asumsi data disimpan saat login/registrasi)
    const storedUser = JSON.parse(localStorage.getItem('user_data')) || { name: 'Muhammad Agung' };
    const userName = storedUser.name || 'Muhammad Agung';

    // State untuk form
    const [formData, setFormData] = useState({
        id: null,
        title: '',
        content: '',
        is_active: 1
    });

    const API_URL = 'http://127.0.0.1:8000/api/informations';
    const token = localStorage.getItem('auth_token');

    // 1. READ
    const fetchInformations = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Pastikan data dipetakan dengan benar sesuai struktur API Laravel
            setInformations(response.data.data || response.data);
        } catch (error) {
            console.error("Gagal mengambil data", error);
            if (error.response?.status === 401) {
                Swal.fire('Sesi Berakhir', 'Silahkan login kembali', 'info');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInformations();
    }, []);

    // 2. CREATE & UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();
        const isEdit = formData.id !== null;
        
        Swal.fire({
            title: 'Sedang Memproses...',
            text: 'Menyimpan data ke server',
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });

        try {
            if (isEdit) {
                await axios.put(`${API_URL}/${formData.id}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post(API_URL, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }

            Swal.fire({
                title: 'Berhasil!',
                text: `Informasi atas nama ${userName} telah ${isEdit ? 'diperbarui' : 'diterbitkan'}.`,
                icon: 'success',
                confirmButtonColor: '#2563eb'
            });

            closeModal();
            fetchInformations();
        } catch (error) {
            Swal.fire('Gagal!', 'Terjadi kesalahan sistem. Cek koneksi API Anda.', 'error');
        }
    };

    // 3. DELETE
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Hapus Data?',
            text: "Konfirmasi penghapusan informasi ini secara permanen.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal'
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`${API_URL}/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchInformations();
                Swal.fire('Terhapus!', 'Data berhasil dibuang.', 'success');
            } catch (error) {
                Swal.fire('Gagal', 'Tidak dapat menghapus data.', 'error');
            }
        }
    };

    const openEditModal = (info) => {
        setFormData({
            id: info.id,
            title: info.title,
            content: info.content,
            is_active: info.is_active
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setFormData({ id: null, title: '', content: '', is_active: 1 });
    };

    return (
        <div className="p-6 md:p-10 bg-[#f8fafc] min-h-screen font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">
                            Portal <span className="text-blue-600">Informasi Digital</span>
                        </h1>
                        <p className="text-gray-500 mt-1 text-sm font-medium italic">
                            Administrator: <span className="text-gray-800 font-bold">{userName}</span>
                        </p>
                    </div>
                    <button 
                        onClick={() => setShowModal(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.15em] transition-all shadow-lg shadow-blue-200 active:scale-95"
                    >
                        + Tambah Pengumuman
                    </button>
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mb-4"></div>
                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Sinkronisasi Data {userName}...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {informations.length > 0 ? informations.map((info) => (
                            <div key={info.id} className="bg-white p-8 rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                                <div className="flex justify-between items-start mb-6">
                                    <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full ${info.is_active ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                                        {info.is_active ? '● Online' : '○ Offline'}
                                    </span>
                                    <div className="flex gap-2">
                                        <button onClick={() => openEditModal(info)} className="p-2 text-gray-300 hover:text-blue-600 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2.5 2.5 0 113.536 3.536L12 20.414H8v-4l9.172-9.172z" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                
                                <h3 className="font-black text-xl text-gray-800 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                                    {info.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow line-clamp-4">
                                    {info.content}
                                </p>
                                
                                <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 bg-blue-600 rounded-xl flex items-center justify-center text-[10px] font-bold text-white">
                                            {userName.charAt(0)}
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">
                                            By {userName}
                                        </span>
                                    </div>
                                    <button 
                                        onClick={() => handleDelete(info.id)}
                                        className="text-red-400 hover:text-red-600 text-[10px] font-black uppercase tracking-widest transition-colors"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        )) : (
                            <div className="col-span-full text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
                                <p className="text-gray-400 font-black uppercase tracking-[0.2em] text-xs">Belum Ada Informasi Terdaftar</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Modal CRUD */}
            {showModal && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-[100]">
                    <div className="bg-white rounded-[3rem] p-10 w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-300">
                        <div className="mb-8">
                            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">
                                {formData.id ? 'Edit' : 'Publikasi'} <span className="text-blue-600">Baru</span>
                            </h2>
                            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Sistem Manajemen Informasi</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 px-1">Judul Utama</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-100 focus:bg-white rounded-[1.25rem] p-4 text-sm font-bold text-gray-700 outline-none transition-all"
                                    placeholder="Masukkan judul informasi..."
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 px-1">Isi Pesan</label>
                                <textarea 
                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-100 focus:bg-white rounded-[1.25rem] p-4 text-sm font-medium text-gray-600 h-40 outline-none resize-none transition-all"
                                    placeholder="Tuliskan deskripsi lengkap di sini..."
                                    value={formData.content}
                                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                                    required
                                ></textarea>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button 
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    Batal
                                </button>
                                <button 
                                    type="submit"
                                    className="flex-1 px-6 py-4 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
                                >
                                    {formData.id ? 'Simpan Perubahan' : 'Terbitkan Sekarang'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Informasi;