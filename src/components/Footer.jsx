import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { auth } from '../firebaseConfig';

export default function Footer() {
  const location = useLocation();
  const currentUser = auth.currentUser;

  // Fungsi untuk scroll ke atas saat navigasi diklik
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Kolom 1: Identitas & Deskripsi */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <h3 className="text-xl font-black tracking-tighter uppercase">
            INFORMASI <span className="text-blue-500">DIGITAL</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
            Platform manajemen data terintegrasi menggunakan arsitektur <strong>MySQL</strong> dan <strong>Firebase</strong>. 
            Solusi digital untuk efisiensi sistem informasi yang aman dan terpusat.
          </p>
          <div className="flex justify-center md:justify-start gap-4 pt-2">
            <span className="text-[10px] bg-gray-800 px-3 py-1 rounded text-blue-400 border border-gray-700 font-bold uppercase">
              v1.0 Stable
            </span>
            <span className="text-[10px] bg-gray-800 px-3 py-1 rounded text-green-400 border border-gray-700 font-bold uppercase">
              System Online
            </span>
          </div>
        </div>

        {/* Kolom 2: Navigasi Cepat (Dinamis berdasarkan Login) */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-bold mb-6 text-gray-200 uppercase tracking-widest text-xs">Navigasi Utama</h4>
          <ul className="text-gray-400 text-sm space-y-4">
            <li>
              <Link to="/" onClick={scrollToTop} className="hover:text-blue-500 transition-colors flex items-center justify-center md:justify-start gap-2">
                {currentUser ? "Dasbor Utama" : "Beranda"}
              </Link>
            </li>

            {/* Navigasi Tambahan Khusus Jika Sudah Login */}
            {currentUser && (
              <>
                <li>
                  <Link to="/informasi" onClick={scrollToTop} className="hover:text-blue-500 transition-colors">
                    Pusat Informasi
                  </Link>
                </li>
                <li>
                  <Link to="/laporan-list" onClick={scrollToTop} className="hover:text-blue-500 transition-colors">
                    Riwayat Laporan
                  </Link>
                </li>
                <li>
                  <Link to="/laporan" onClick={scrollToTop} className="hover:text-blue-500 transition-colors">
                    Buat Laporan Baru
                  </Link>
                </li>
              </>
            )}

            <li>
              {currentUser ? (
                <div className="flex items-center justify-center md:justify-start gap-2 text-green-500 font-medium pt-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-black">Sesi Aktif</span>
                </div>
              ) : (
                <Link to="/login" onClick={scrollToTop} className="hover:text-blue-500 transition-colors font-bold text-blue-400">
                  Masuk Sistem &rarr;
                </Link>
              )}
            </li>
          </ul>
        </div>

        {/* Kolom 3: Kontak & Administrasi */}
        <div className="flex flex-col items-center md:items-start sm:col-span-2 md:col-span-1">
          <h4 className="font-bold mb-6 text-gray-200 uppercase tracking-widest text-xs">Kontak Administrasi</h4>
          <div className="text-gray-400 text-sm space-y-4 w-full">
            
            {/* Link Email Aktif */}
            <div className="flex items-center justify-center md:justify-start gap-3 group">
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center text-blue-500 shadow-inner group-hover:bg-blue-500 group-hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <a 
                href="mailto:muhammad.10523003@iwu.ac.id" 
                className="font-mono text-xs md:text-sm hover:text-blue-400 transition-colors duration-200"
              >
                muhammad.10523003@iwu.ac.id
              </a>
            </div>

            {/* Lokasi */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center text-blue-500 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="font-medium text-xs md:text-sm">Bandung, Jawa Barat, Indonesia</span>
            </div>

          </div>
        </div>
      </div>
      
      {/* Footer Bottom: Copyright & Status */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-[9px] md:text-[10px] tracking-widest uppercase font-medium">
        <p className="text-center md:text-left">&copy; {new Date().getFullYear()} Digital Info System. All Rights Reserved.</p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <span className="flex items-center gap-1.5 border-b border-transparent hover:border-gray-600 transition-all cursor-default">
            <span className="w-1 h-1 bg-blue-500 rounded-full"></span> Security: Firebase Auth
          </span>
          <span className="flex items-center gap-1.5 border-b border-transparent hover:border-gray-600 transition-all cursor-default">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span> Database: MySQL Sanctum
          </span>
        </div>
      </div>
    </footer>
  );
}