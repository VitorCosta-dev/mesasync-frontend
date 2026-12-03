import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login/Login';
import EmentaDigital from './pages/ementa/EmentaDigital';
import HistoricoCaixa from './pages/caixa/HistoricoCaixa';
import { AuthProvider, useAuth } from './lib/auth';
import './style.css';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function LoginRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/ementa" replace /> : <Login />;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/ementa" element={<ProtectedRoute><EmentaDigital /></ProtectedRoute>} />
        <Route path="/caixa" element={<ProtectedRoute><HistoricoCaixa /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);