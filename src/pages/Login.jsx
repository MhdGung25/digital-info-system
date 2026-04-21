import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebaseConfig'; 
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { toast } from 'react-hot-toast'; 
import api from '../api/axios'; 

export default function Login({ onLoginSuccess }) { // Tambahkan Prop onLoginSuccess
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const clearSession = async () => {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      await signOut(auth).catch(() => {});
    };
    clearSession();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    const toastId = toast.loading("Memverifikasi kredensial...");

    try {
      // 1. FIREBASE AUTH
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const fbUser = userCredential.user;

      toast.loading("Sinkronisasi database MySQL...", { id: toastId });

      // 2. MYSQL SYNC & TOKEN EXCHANGE
      const response = await api.post('/auth/login-check', {
        firebase_uid: fbUser.uid,
        email: fbUser.email,
        name: fbUser.displayName || email.split('@')[0]
      });

      if (response.data.status === 'success') {
        // Simpan data
        localStorage.setItem('auth_token', response.data.access_token);
        localStorage.setItem('user_data', JSON.stringify(response.data.user));
        
        // JALANKAN FUNGSI INI AGAR APP.JS LANGSUNG BERUBAH STATE-NYA
        onLoginSuccess(response.data.user);
        
        toast.success("Masuk Berhasil! Membuka Dasbor.", { id: toastId });
        
        // Redirect instan
        navigate('/dashboard', { replace: true });
      } else {
        throw new Error(response.data.message || "UID tidak cocok di database.");
      }

    } catch (error) {
      console.error("Login Error:", error);
      let msg = "Gagal masuk. Periksa database MySQL Anda.";
      if (error.code === 'auth/invalid-credential') msg = "Email atau sandi salah.";
      
      toast.error(msg, { id: toastId });
      await signOut(auth);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">
            Masuk <span className="text-blue-600">Sistem</span>
          </h2>
          <p className="text-gray-400 text-[10px] mt-2 font-bold uppercase tracking-widest">
            Sistem Informasi Digital Terintegrasi
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase ml-1 tracking-widest">Alamat Email</label>
            <input 
              required
              type="email" 
              disabled={isLoading}
              placeholder="nama@email.com" 
              className="w-full mt-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all disabled:opacity-50"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>

          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase ml-1 tracking-widest">Kata Sandi</label>
            <div className="relative">
              <input 
                required
                type={showPassword ? "text" : "password"} 
                disabled={isLoading}
                placeholder="••••••••" 
                className="w-full mt-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all disabled:opacity-50"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-blue-600 uppercase"
              >
                {showPassword ? "Sembunyi" : "Lihat"}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full text-white py-4 rounded-2xl font-black shadow-lg transition-all flex justify-center items-center gap-3 uppercase tracking-wider mt-4 ${
              isLoading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-blue-200'
            }`}
          >
            {isLoading ? "Sinkronisasi..." : "Masuk Sekarang"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 font-medium tracking-wide">
            Belum terdaftar di database? <br/>
            <Link to="/register" className="text-blue-600 font-black hover:underline uppercase">Buat Akun Baru</Link>
          </p>
        </div>
      </div>
    </div>
  );
}