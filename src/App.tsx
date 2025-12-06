import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { FontSizeProvider } from './contexts/FontSizeContext';
import { ContrastProvider } from './contexts/ContrastContext';
import { LandingPage } from './pages/LandingPage';
import { QuickStartPage } from './pages/QuickStartPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { ProtectedRoute } from './components/ProtectedRoute';

export default function App() {
  return (
    <LanguageProvider>
      <FontSizeProvider>
        <ContrastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/start" element={<QuickStartPage />} />
              <Route 
                path="/simulator" 
                element={
                  <ProtectedRoute>
                    <SimulatorPage />
                  </ProtectedRoute>
                } 
              />
              {/* Redirect old routes to new structure */}
              <Route path="/koraci" element={<Navigate to="/start" replace />} />
              <Route path="/profil" element={<Navigate to="/start" replace />} />
              <Route path="/prava" element={<Navigate to="/start" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ContrastProvider>
      </FontSizeProvider>
    </LanguageProvider>
  );
}