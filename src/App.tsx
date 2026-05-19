import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import StudentPortal from './pages/StudentPortal';
import AdminDashboard from './pages/AdminDashboard';
import DeliveryWorker from './pages/DeliveryWorker';
import { FirebaseProvider, useFirebase } from './context/FirebaseContext';

const AppRoutes = () => {
  const { user, userData, loading } = useFirebase();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/portal" element={user ? <StudentPortal /> : <Navigate to="/" />} />
      <Route path="/admin" element={user && userData?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
      <Route path="/worker" element={user && userData?.role === 'worker' ? <DeliveryWorker /> : <Navigate to="/" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default function App() {
  return (
    <FirebaseProvider>
      <Router>
        <AppRoutes />
      </Router>
    </FirebaseProvider>
  );
}
