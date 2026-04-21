import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { auth, db } from './firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

// Import Komponen
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Hero from './components/Hero';
import Features from './components/Features';
import ReportUI from './components/ReportUI'; 

// Import Halaman
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Informasi from './pages/Informasi';
import ReportListUI from './pages/ReportListUI';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fungsi untuk membersihkan sesi (Logout paksa)
  const handleForceLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      setIsLoggedIn(false);
      setUserProfile(null);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  // Fungsi dipanggil setelah Login MySQL berhasil
  const handleLoginSuccess = (userData) => {
    setUserProfile(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user_data', JSON.stringify(userData));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const mysqlToken = localStorage.getItem('auth_token');
      const localData = localStorage.getItem('user_data');

      if (user && mysqlToken) {
        setIsLoggedIn(true);
        if (localData) setUserProfile(JSON.parse(localData));

        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            const firestoreData = userDoc.data();
            setUserProfile(prev => ({
              ...prev,
              uid: user.uid,
              role: firestoreData.role || 'user',
              name: prev?.name || firestoreData.name
            }));
          }
        } catch (err) {
          console.warn("Firestore sync skipped");
        }
      } else {
        const publicPaths = ['/login', '/register', '/'];
        if (!publicPaths.includes(window.location.pathname)) {
           await handleForceLogout();
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (window.confirm("Apakah anda yakin ingin keluar dari sistem?")) {
      const logoutToast = toast.loading("Mengakhiri sesi...");
      await handleForceLogout();
      toast.success("Sesi telah berakhir.", { id: logoutToast });
    }
  };

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"></div>
      <p className="mt-4 text-gray-500 font-mono text-[10px] uppercase tracking-widest">Memuat Sesi...</p>
    </div>
  );

  return (
    <Router>
      <Toaster position="top-center" />
      <ScrollToTop /> 
      <div className="flex flex-col min-h-screen">
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        
        <main className="flex-grow pt-16 bg-gray-50">
          <Routes>
            <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <><Hero /><Features /></>} />
            
            <Route 
              path="/login" 
              element={!isLoggedIn ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/dashboard" replace />} 
            />
            <Route path="/register" element={!isLoggedIn ? <Register /> : <Navigate to="/dashboard" replace />} />
            
            <Route 
              path="/dashboard" 
              element={isLoggedIn ? <Dashboard userName={userProfile?.name} /> : <Navigate to="/login" replace />} 
            />

            <Route 
              path="/informasi" 
              element={isLoggedIn ? <Informasi /> : <Navigate to="/login" replace />} 
            />

            {/* Proteksi Halaman Laporan (Baru) */}
            <Route 
              path="/laporan" 
              element={isLoggedIn ? <ReportUI /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/laporan-list" 
              element={isLoggedIn ? <ReportListUI /> : <Navigate to="/login" replace />} 
            />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;