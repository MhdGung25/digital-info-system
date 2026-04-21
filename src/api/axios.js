import axios from 'axios';

/**
 * 1. INISIALISASI (Buat instance dulu)
 * BaseURL menunjuk ke backend Laravel Anda di http://127.0.0.1:8000/api
 */
const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api', 
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

/**
 * 2. INTERCEPTOR REQUEST
 * Otomatis menyisipkan token 'Bearer' di setiap request jika token tersedia.
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * 3. INTERCEPTOR RESPONSE
 * Menangani error 401 (Sesi habis) atau 500 (Server Error) secara global.
 */
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Jika token kadaluarsa atau tidak sah (401)
            if (error.response.status === 401) {
                localStorage.removeItem('auth_token');
                // Catatan: Navigasi ke /login dilakukan di komponen (Dashboard.jsx) 
                // agar tidak menyebabkan "Throttling navigation" di browser.
            }
            
            // Log error 500 (Internal Server Error) untuk mempermudah debug Laravel
            if (error.response.status === 500) {
                console.error("Backend Error (500): Cek logs Laravel (storage/logs/laravel.log).");
            }
        }
        return Promise.reject(error);
    }
);

// 4. EXPORT (Gunakan instance yang sudah dikonfigurasi)
export default api;