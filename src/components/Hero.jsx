import React from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebaseConfig';

export default function Hero() {
  const navigate = useNavigate();
  
  // Cek apakah ada user yang sedang login di Firebase
  const currentUser = auth.currentUser;

  const handlePrimaryAction = () => {
    if (currentUser) {
      // Jika sudah login, langsung ke dashboard
      navigate('/dashboard');
    } else {
      // Jika belum, ke halaman login
      navigate('/login');
    }
  };

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen text-center px-6 bg-gray-50 overflow-hidden">
      
      {/* Efek Background Dekoratif - Responsif (Blur mengecil di mobile) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden z-0 opacity-30 md:opacity-20 pointer-events-none">
        <div className="absolute top-[-5%] left-[-15%] md:left-[-10%] w-[60%] md:w-[40%] h-[40%] bg-blue-400 rounded-full blur-[80px] md:blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-15%] md:right-[-10%] w-[50%] md:w-[30%] h-[30%] bg-indigo-400 rounded-full blur-[70px] md:blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto animate-in fade-in zoom-in duration-700">
        
        {/* Badge Label (Khusus Desktop & Tablet) */}
        <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </span>
          Next-Gen Information System
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-gray-900 tracking-tighter leading-[1.1] md:leading-tight">
          Sistem Informasi <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Digital Modern
          </span>
        </h2>
        
        <p className="text-gray-500 max-w-xl md:max-w-3xl mb-10 text-base sm:text-lg md:text-xl leading-relaxed mx-auto font-medium px-2">
          Platform terintegrasi untuk pengelolaan data cerdas menggunakan arsitektur 
          <strong> MySQL</strong> & <strong>Firebase</strong>. Monitor laporan, kelola informasi, 
          dan tingkatkan produktivitas dalam satu ekosistem digital yang aman.
        </p>

        {/* Tombol Aksi - Stack di Mobile, Row di Desktop */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4 sm:px-0">
          <button 
            onClick={handlePrimaryAction}
            className="group relative bg-blue-600 text-white px-8 md:px-10 py-4 rounded-2xl font-black text-sm md:text-lg hover:bg-blue-700 hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all shadow-xl shadow-blue-200 w-full sm:w-auto overflow-hidden uppercase tracking-widest"
          >
            <span className="relative z-10">{currentUser ? "Buka Dashboard" : "Mulai Sekarang"}</span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
          
          <button 
            onClick={() => {
              const element = document.getElementById('features');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              } else {
                navigate('/');
              }
            }}
            className="bg-white text-gray-700 border border-gray-200 px-8 md:px-10 py-4 rounded-2xl font-black text-sm md:text-lg hover:bg-gray-50 hover:border-gray-300 transition-all w-full sm:w-auto uppercase tracking-widest shadow-sm"
          >
            Pelajari Fitur
          </button>
        </div>
      </div>

      {/* Indikator Status - Tetap di Bawah (Dibuat scroll-safe di mobile) */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] whitespace-nowrap bg-white/50 backdrop-blur-sm sm:bg-transparent p-2 rounded-full">
        <div className="flex items-center gap-2">
          <span className="flex h-1.5 md:h-2 w-1.5 md:w-2 rounded-full bg-green-500"></span>
          MySQL Connected
        </div>
        <span className="hidden sm:block opacity-30">|</span>
        <div className="flex items-center gap-2">
          <span className="flex h-1.5 md:h-2 w-1.5 md:w-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]"></span>
          Firebase Auth Active
        </div>
      </div>

    </section>
  );
}