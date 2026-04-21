import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Komponen ScrollToTop Universal
 * Menjamin posisi layar kembali ke atas (0,0) setiap perpindahan rute.
 * Dioptimalkan untuk Laptop, Android, dan iOS.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Logika Utama: Memaksa browser ke titik 0,0
    const scrollToTop = () => {
      try {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant", // 'instant' paling stabil untuk perpindahan halaman
        });
      } catch (error) {
        // Fallback klasik jika 'instant' tidak didukung browser lama
        window.scrollTo(0, 0);
      }

      // 2. Tambahan untuk HP (iOS/Android): Memastikan elemen body juga naik
      // Terkadang di mobile, scroll tertahan di elemen pembungkus (wrapper)
      document.body.scrollTop = 0; // Untuk Safari
      document.documentElement.scrollTop = 0; // Untuk Chrome, Firefox, IE dan Opera
    };

    // Menjalankan fungsi dengan sedikit delay (0ms) untuk memastikan 
    // DOM sudah selesai dirender oleh React Router
    const timeoutId = setTimeout(scrollToTop, 0);

    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
}