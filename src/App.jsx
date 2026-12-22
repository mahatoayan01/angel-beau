import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { SalonProvider } from './context/SalonContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { LocationPage } from './pages/LocationPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { OwnerLoginPage } from './pages/OwnerLoginPage';
import { OwnerDashboardPage } from './pages/OwnerDashboardPage';

/**
 * Restores deep links saved by public/404.html on hosts like GitHub Pages.
 */
function SpaRedirectHandler() {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('angel_spa_redirect');
      if (saved) {
        sessionStorage.removeItem('angel_spa_redirect');
        navigate(saved, { replace: true });
      }
    } catch {
      // ignore storage restrictions
    }
  }, [navigate]);

  return null;
}

export default function App() {
  return (
    <SalonProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SpaRedirectHandler />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/location" element={<LocationPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/owner/login" element={<OwnerLoginPage />} />
            <Route path="/owner/dashboard" element={<OwnerDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SalonProvider>
  );
}
