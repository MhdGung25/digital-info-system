import React from 'react';

const featureList = [
  {
    icon: "🚀",
    title: "Sinkronisasi Realtime",
    desc: "Data tersinkronisasi otomatis antara Firebase Cloud dan database MySQL lokal secara instan.",
    color: "group-hover:text-blue-600"
  },
  {
    icon: "🔐",
    title: "Double Security",
    desc: "Sistem keamanan berlapis menggunakan Firebase Authentication dan proteksi API pada server Laravel.",
    color: "group-hover:text-indigo-600"
  },
  {
    icon: "📊",
    title: "Manajemen Terpusat",
    desc: "Kelola seluruh data informasi digital Anda dalam satu dashboard yang intuitif dan mudah digunakan.",
    color: "group-hover:text-emerald-600"
  },
  {
    icon: "📱",
    title: "Responsif Total",
    desc: "Tampilan yang dioptimalkan untuk performa maksimal di perangkat mobile, tablet, maupun desktop.",
    color: "group-hover:text-orange-500"
  },
  {
    icon: "🛠️",
    title: "Arsitektur Modern",
    desc: "Dibangun dengan stack teknologi terbaru: React, Tailwind CSS, Laravel, dan MySQL.",
    color: "group-hover:text-purple-600"
  },
  {
    icon: "📂",
    title: "Penyimpanan Aman",
    desc: "Integrasi database yang kokoh memastikan integritas data Anda terjaga dengan backup yang terjadwal.",
    color: "group-hover:text-red-500"
  }
];

export default function Features() {
  return (
    <section 
      id="features" 
      className="py-24 bg-white px-4 border-t border-gray-100 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-blue-600 font-extrabold tracking-widest uppercase text-xs mb-3">
            Sistem Terintegrasi
          </h2>
          <h3 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter leading-tight">
            MENGAPA SISTEM KAMI <br className="hidden md:block" /> LEBIH UNGGUL?
          </h3>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Grid System: 1 Kolom di HP, 2 di Tablet, 3 di Laptop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {featureList.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 md:p-10 border border-gray-100 rounded-[2.5rem] bg-gray-50 hover:bg-white hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 cursor-default flex flex-col items-start"
            >
              <div className={`text-4xl md:text-5xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 inline-block`}>
                {item.icon}
              </div>
              
              <h4 className={`font-black text-xl mb-4 text-gray-800 tracking-tight transition-colors duration-300 ${item.color}`}>
                {item.title}
              </h4>
              
              <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}