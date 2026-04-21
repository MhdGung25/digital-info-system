import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';

export default function Home() {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Padding top sudah diatur secara global di main App.jsx, 
        jadi di sini kita fokus menyusun urutan komponen Landing Page.
      */}
      
      {/* 1. Bagian Hero (Pembuka) */}
      <Hero />

      {/* 2. Bagian Fitur (Detail Informasi) */}
      <Features />

      {/* 3. Section Tambahan: CTA (Call to Action) */}
      <section className="py-20 bg-blue-600 text-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">
            Mulai Transformasi Digital Anda Sekarang
          </h2>
          <p className="text-blue-100 mb-10 text-lg">
            Bergabunglah dengan ribuan pengguna lainnya yang telah mendigitalisasi data mereka 
            dengan aman dan efisien.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-2xl font-bold hover:bg-gray-100 transition-all active:scale-95 shadow-xl">
              Daftar Gratis
            </button>
            <button className="bg-transparent border-2 border-blue-400 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-500 transition-all">
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}