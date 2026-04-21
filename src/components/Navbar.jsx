import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ isLoggedIn, onLogout }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (isLoggedIn) {
      const savedUser = localStorage.getItem('user_data');
      if (savedUser) {
        try {
          setUserData(JSON.parse(savedUser));
        } catch (e) {
          console.error("Gagal membaca data user");
        }
      }
    } else {
      setUserData(null);
    }
    
    // Tutup menu otomatis saat pindah halaman
    setIsMenuOpen(false);
  }, [isLoggedIn, location.pathname]); 

  // Fungsi helper untuk mengecek link aktif
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* --- SISI KIRI: Brand Logo & Links --- */}
        <div className="flex items-center gap-4">
          <Link to="/" className="group flex items-center">
            <h1 className="text-lg md:text-xl font-black text-gray-800 tracking-tighter uppercase">
              Informasi <span className="text-blue-600 group-hover:text-blue-700 transition-colors">Digital</span>
            </h1>
          </Link>

          {/* Desktop Menu Links */}
          <div className="hidden md:flex items-center ml-6 gap-6">
            <Link 
              to={isLoggedIn ? "/dashboard" : "/"} 
              className={`text-[11px] font-black uppercase tracking-widest transition-all ${
                isActive("/") || isActive("/dashboard") 
                ? "text-blue-600 border-b-2 border-blue-600 pb-1" 
                : "text-gray-400 hover:text-blue-600"
              }`}
            >
              {isLoggedIn ? "Dasbor" : "Beranda"}
            </Link>

            {isLoggedIn && (
              <>
                <Link 
                  to="/informasi" 
                  className={`text-[11px] font-black uppercase tracking-widest transition-all ${
                    isActive("/informasi") 
                    ? "text-blue-600 border-b-2 border-blue-600 pb-1" 
                    : "text-gray-400 hover:text-blue-600"
                  }`}
                >
                  Informasi
                </Link>

                {/* Link ke Riwayat Laporan (Halaman Utama Laporan) */}
                <Link 
                  to="/laporan-list" 
                  className={`text-[11px] font-black uppercase tracking-widest transition-all ${
                    isActive("/laporan-list") || isActive("/laporan")
                    ? "text-blue-600 border-b-2 border-blue-600 pb-1" 
                    : "text-gray-400 hover:text-blue-600"
                  }`}
                >
                  Laporan
                </Link>
              </>
            )}
          </div>
        </div>
        
        {/* --- SISI KANAN: Profil & Logout --- */}
        <div className="flex items-center gap-2 md:gap-4">
          {isLoggedIn ? (
            <>
              <div className="hidden sm:flex flex-col items-end leading-none mr-2 pr-4 border-r border-gray-100">
                <span className="text-[10px] font-black text-gray-800 uppercase tracking-tighter">
                  {userData?.name || 'User'}
                </span>
                <span className="text-[9px] text-blue-500 font-bold tracking-tight">
                  {userData?.email}
                </span>
              </div>
              
              <button 
                onClick={onLogout}
                className="bg-red-50 text-red-600 border border-red-100 px-3 md:px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all active:scale-95"
              >
                Keluar
              </button>
            </>
          ) : (
            <Link 
              to="/login" 
              className="bg-blue-600 text-white px-5 md:px-7 py-2 md:py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
            >
              Masuk
            </Link>
          )}

          {/* HAMBURGER ICON */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* --- MOBILE DROPDOWN --- */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          {isLoggedIn ? (
            <>
              <div className="px-4 py-3 bg-blue-50/50 rounded-2xl mb-2">
                <p className="text-[10px] font-black text-gray-800 uppercase tracking-widest">{userData?.name}</p>
                <p className="text-[9px] text-blue-600 font-bold">{userData?.email}</p>
              </div>
              <Link to="/dashboard" className={`block text-xs font-black uppercase tracking-widest p-4 rounded-2xl ${isActive("/dashboard") ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-600"}`}>
                Dasbor
              </Link>
              <Link to="/informasi" className={`block text-xs font-black uppercase tracking-widest p-4 rounded-2xl ${isActive("/informasi") ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-600"}`}>
                Manajemen Informasi
              </Link>
              {/* Mobile Link mengarah ke LIST bukan FORM langsung */}
              <Link to="/laporan-list" className={`block text-xs font-black uppercase tracking-widest p-4 rounded-2xl ${isActive("/laporan-list") ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-600"}`}>
                Riwayat Laporan
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className="block text-xs font-black uppercase tracking-widest p-4 rounded-2xl bg-gray-50">Beranda Utama</Link>
              <Link to="/login" className="block text-xs font-black uppercase tracking-widest p-4 rounded-2xl bg-blue-600 text-white">Masuk Akun</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}