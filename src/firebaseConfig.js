import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { 
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager 
} from "firebase/firestore";

// Konfigurasi Firebase Anda
const firebaseConfig = {
  apiKey: "AIzaSyANN23Fbxzpea5WtabgzcZTbX-xs1wL1S0",
  authDomain: "sehat-hidup-52205.firebaseapp.com",
  projectId: "sehat-hidup-52205",
  storageBucket: "sehat-hidup-52205.firebasestorage.app",
  messagingSenderId: "563216337059",
  appId: "1:563216337059:web:43ac91c5f2360557f65716",
  measurementId: "G-QS7YEB43NW"
};

// 1. Inisialisasi Firebase App
const app = initializeApp(firebaseConfig);

// 2. Inisialisasi Layanan Autentikasi
export const auth = getAuth(app);

/**
 * 3. Inisialisasi Firestore dengan Cache Settings Terbaru (Pengganti enableIndexedDbPersistence)
 * localCache: Menggunakan persistentLocalCache agar data tetap ada meski browser di-refresh.
 * tabManager: persistentMultipleTabManager memungkinkan sinkronisasi data antar tab browser yang terbuka.
 */
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

export default app;