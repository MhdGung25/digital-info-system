import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebaseConfig';
import { 
  createUserWithEmailAndPassword, 
  updateProfile, 
  signOut,
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { toast } from 'react-hot-toast';
import api from '../api/axios';

export default function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const { name, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /**
   * Fungsi Sinkronisasi ke Laravel
   * Memastikan data yang dikirim sesuai dengan validator di backend
   */
  const syncToMySQL = async (fbUser) => {
    return await api.post('/auth/register-sync', {
      firebase_uid: fbUser.uid,
      name: name || fbUser.displayName,
      email: fbUser.email,
    });
  };

  /**
   * Handler Utama Pendaftaran
   */
  const handleRegister = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    // 1. VALIDASI INPUT
    if (!email.endsWith('@gmail.com')) {
      return toast.error("Hanya alamat @gmail.com yang diperbolehkan!");
    }
    if (password !== confirmPassword) {
      return toast.error("Konfirmasi sandi tidak cocok!");
    }
    if (password.length < 6) {
      return toast.error("Sandi minimal 6 karakter!");
    }

    setIsLoading(true);
    const toastId = toast.loading("Memproses pendaftaran...");

    try {
      let fbUser;
      
      try {
        // 2. COBA DAFTAR KE FIREBASE
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        fbUser = userCredential.user;
        await updateProfile(fbUser, { displayName: name });
      } catch (fbError) {
        // 3. RECOVERY LOGIC: Jika email sudah ada di Firebase
        if (fbError.code === 'auth/email-already-in-use') {
          toast.loading("Email sudah terdaftar, menyinkronkan data...", { id: toastId });
          // Login untuk mendapatkan UID agar bisa sinkron ke MySQL
          const loginPrev = await signInWithEmailAndPassword(auth, email, password);
          fbUser = loginPrev.user;
        } else {
          throw fbError;
        }
      }

      // 4. SINKRONISASI KE MYSQL (LARAVEL)
      const response = await syncToMySQL(fbUser);

      if (response.data.status === 'success') {
        toast.success("Pendaftaran & Sinkronisasi Berhasil!", { id: toastId });
        
        // Logout dari Firebase agar user masuk lewat halaman login (opsional)
        await signOut(auth); 
        
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } else {
        throw new Error("Respons backend tidak sukses.");
      }

    } catch (error) {
      console.error("Register Error:", error);
      let msg = "Terjadi kesalahan sistem.";
      
      // Error handling berdasarkan status code
      if (error.code === 'auth/invalid-credential') msg = "Email ada di Cloud tapi sandi salah.";
      if (error.response?.status === 500) msg = "Database MySQL Error. Pastikan migration sudah dijalankan.";
      if (error.response?.status === 422) msg = "Data tidak valid menurut server.";

      toast.error(msg, { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12 font-sans">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">
            Daftar <span className="text-blue-600">Sistem</span>
          </h2>
          <p className="text-gray-400 text-[10px] mt-2 font-bold uppercase tracking-widest">
            Khusus @gmail.com & Auto-Sync MySQL
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase ml-1 tracking-widest">Nama Lengkap</label>
            <input 
              required name="name" type="text" disabled={isLoading}
              className="w-full mt-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              placeholder="Contoh: Muhammad Agung" value={name} onChange={handleChange}
            />
          </div>

          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase ml-1 tracking-widest">Email Gmail</label>
            <input 
              required name="email" type="email" disabled={isLoading}
              className="w-full mt-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
              placeholder="user@gmail.com" value={email} onChange={handleChange}
            />
          </div>

          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase ml-1 tracking-widest">Kata Sandi</label>
            <div className="relative">
              <input 
                required name="password" type={showPassword ? "text" : "password"} disabled={isLoading}
                className="w-full mt-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                placeholder="••••••" value={password} onChange={handleChange}
              />
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-blue-600 uppercase"
              >
                {showPassword ? "Tutup" : "Lihat"}
              </button>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase ml-1 tracking-widest">Konfirmasi Sandi</label>
            <div className="relative">
              <input 
                required name="confirmPassword" type={showConfirmPassword ? "text" : "password"} disabled={isLoading}
                className="w-full mt-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                placeholder="••••••" value={confirmPassword} onChange={handleChange}
              />
              <button 
                type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-blue-600 uppercase"
              >
                {showConfirmPassword ? "Tutup" : "Lihat"}
              </button>
            </div>
          </div>

          <button 
            type="submit" disabled={isLoading}
            className={`w-full text-white py-4 rounded-2xl font-black shadow-lg transition-all flex justify-center items-center gap-3 uppercase tracking-wider mt-6 ${
              isLoading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-blue-200'
            }`}
          >
            {isLoading ? "Sinkronisasi..." : "Daftar Sekarang"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 font-medium tracking-wide">
            Sudah punya akun? <br/>
            <Link to="/login" className="text-blue-600 font-black hover:underline uppercase">Masuk di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}