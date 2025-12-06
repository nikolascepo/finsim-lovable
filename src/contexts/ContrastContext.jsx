import React, { createContext, useContext, useState, useEffect } from 'react';

const ContrastContext = createContext();

export function useContrast() {
  const context = useContext(ContrastContext);
  if (!context) {
    throw new Error('useContrast mora biti korišten unutar ContrastProvider');
  }
  return context;
}

export function ContrastProvider({ children }) {
  const [highContrast, setHighContrast] = useState(() => {
    const saved = localStorage.getItem('finsim-high-contrast');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('finsim-high-contrast', highContrast);
    
    // Primijeni high contrast klasu na body
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  const toggleContrast = () => {
    setHighContrast(prev => !prev);
  };

  return (
    <ContrastContext.Provider value={{ highContrast, toggleContrast }}>
      {children}
    </ContrastContext.Provider>
  );
}
