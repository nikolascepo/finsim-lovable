import React, { useState, useEffect } from 'react';
import { Type, Eye, RotateCcw } from 'lucide-react';

export function AccessibilityControls() {
  const [fontSize, setFontSize] = useState<'small' | 'normal' | 'large'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  // Load saved preferences from localStorage
  useEffect(() => {
    const savedFontSize = localStorage.getItem('fontSize') as 'small' | 'normal' | 'large' | null;
    const savedContrast = localStorage.getItem('highContrast') === 'true';
    
    if (savedFontSize) setFontSize(savedFontSize);
    if (savedContrast) setHighContrast(savedContrast);
  }, []);

  // Apply font size to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all font size classes
    root.classList.remove('font-size-small', 'font-size-normal', 'font-size-large');
    
    // Add current font size class
    root.classList.add(`font-size-${fontSize}`);
    
    // Debug log
    console.log('✅ Font size changed to:', fontSize);
    console.log('📏 HTML classes:', root.className);
    console.log('🔢 HTML font-size:', window.getComputedStyle(root).fontSize);
    
    // Save to localStorage
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize]);

  // Apply high contrast to document
  useEffect(() => {
    const root = document.documentElement;
    
    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Save to localStorage
    localStorage.setItem('highContrast', highContrast.toString());
  }, [highContrast]);

  const increaseFontSize = () => {
    if (fontSize === 'normal') setFontSize('large');
    else if (fontSize === 'small') setFontSize('normal');
  };

  const decreaseFontSize = () => {
    if (fontSize === 'large') setFontSize('normal');
    else if (fontSize === 'normal') setFontSize('small');
  };

  const resetSettings = () => {
    setFontSize('normal');
    setHighContrast(false);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      paddingRight: '1rem',
      borderRight: '2px solid #e5e7eb'
    }}>
      {/* Font Size Controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
        background: '#f9fafb',
        padding: '0.25rem',
        borderRadius: '10px',
        border: '2px solid #e5e7eb'
      }}>
        {/* Decrease Font */}
        <button
          onClick={decreaseFontSize}
          disabled={fontSize === 'small'}
          title="Smanji font"
          aria-label="Smanji veličinu fonta"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            background: fontSize === 'small' ? '#e5e7eb' : 'white',
            border: '2px solid',
            borderColor: fontSize === 'small' ? '#d1d5db' : '#3b82f6',
            borderRadius: '8px',
            cursor: fontSize === 'small' ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            fontSize: '0.875rem',
            fontWeight: 700,
            color: fontSize === 'small' ? '#9ca3af' : '#3b82f6',
            opacity: fontSize === 'small' ? 0.5 : 1
          }}
          onMouseEnter={(e) => {
            if (fontSize !== 'small') {
              e.currentTarget.style.background = '#dbeafe';
              e.currentTarget.style.transform = 'scale(1.05)';
            }
          }}
          onMouseLeave={(e) => {
            if (fontSize !== 'small') {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
        >
          A-
        </button>

        {/* Normal Font */}
        <button
          onClick={() => setFontSize('normal')}
          title="Normalan font"
          aria-label="Normalna veličina fonta"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            background: fontSize === 'normal' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'white',
            border: '2px solid',
            borderColor: fontSize === 'normal' ? '#2563eb' : '#3b82f6',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.2s',
            fontSize: '1rem',
            fontWeight: 700,
            color: fontSize === 'normal' ? 'white' : '#3b82f6'
          }}
          onMouseEnter={(e) => {
            if (fontSize !== 'normal') {
              e.currentTarget.style.background = '#dbeafe';
              e.currentTarget.style.transform = 'scale(1.05)';
            }
          }}
          onMouseLeave={(e) => {
            if (fontSize !== 'normal') {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
        >
          A
        </button>

        {/* Increase Font */}
        <button
          onClick={increaseFontSize}
          disabled={fontSize === 'large'}
          title="Povećaj font"
          aria-label="Povećaj veličinu fonta"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            background: fontSize === 'large' ? '#e5e7eb' : 'white',
            border: '2px solid',
            borderColor: fontSize === 'large' ? '#d1d5db' : '#3b82f6',
            borderRadius: '8px',
            cursor: fontSize === 'large' ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            fontSize: '1.125rem',
            fontWeight: 700,
            color: fontSize === 'large' ? '#9ca3af' : '#3b82f6',
            opacity: fontSize === 'large' ? 0.5 : 1
          }}
          onMouseEnter={(e) => {
            if (fontSize !== 'large') {
              e.currentTarget.style.background = '#dbeafe';
              e.currentTarget.style.transform = 'scale(1.05)';
            }
          }}
          onMouseLeave={(e) => {
            if (fontSize !== 'large') {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
        >
          A+
        </button>
      </div>

      {/* High Contrast Toggle */}
      <button
        onClick={() => setHighContrast(!highContrast)}
        title={highContrast ? 'Isključi visoki kontrast' : 'Uključi visoki kontrast'}
        aria-label={highContrast ? 'Isključi visoki kontrast' : 'Uključi visoki kontrast'}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '44px',
          height: '44px',
          background: highContrast 
            ? 'linear-gradient(135deg, #7c3aed, #6d28d9)' 
            : 'white',
          border: '2px solid',
          borderColor: highContrast ? '#6d28d9' : '#a855f7',
          borderRadius: '10px',
          cursor: 'pointer',
          transition: 'all 0.2s',
          boxShadow: highContrast ? '0 4px 12px rgba(124, 58, 237, 0.3)' : 'none'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          if (!highContrast) {
            e.currentTarget.style.background = '#f3e8ff';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          if (!highContrast) {
            e.currentTarget.style.background = 'white';
          }
        }}
      >
        <Eye style={{ 
          width: '20px', 
          height: '20px',
          color: highContrast ? 'white' : '#a855f7'
        }} />
      </button>

      {/* Reset Button */}
      <button
        onClick={resetSettings}
        title="Resetuj postavke pristupačnosti"
        aria-label="Resetuj postavke pristupačnosti"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '44px',
          height: '44px',
          background: 'white',
          border: '2px solid #d1d5db',
          borderRadius: '10px',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#fef3c7';
          e.currentTarget.style.borderColor = '#f59e0b';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'white';
          e.currentTarget.style.borderColor = '#d1d5db';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <RotateCcw style={{ 
          width: '18px', 
          height: '18px',
          color: '#6b7280'
        }} />
      </button>
    </div>
  );
}