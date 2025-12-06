import React from 'react';
import { useFontSize } from '../contexts/FontSizeContext';

export function FontSizeControl() {
  const { 
    fontSize,
    increaseFontSize, 
    decreaseFontSize, 
    resetFontSize,
    canIncrease,
    canDecrease
  } = useFontSize();

  const buttonBaseStyle = {
    padding: '0.75rem 1rem',
    border: '3px solid',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontWeight: '900',
    fontSize: '1.25rem',
    fontFamily: 'monospace',
    minWidth: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'white',
      padding: '0.5rem',
      borderRadius: '16px',
      border: '3px solid #e5e7eb',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
    }}>
      {/* A- Smanji */}
      <button
        onClick={decreaseFontSize}
        disabled={!canDecrease}
        style={{
          ...buttonBaseStyle,
          background: canDecrease ? 'linear-gradient(135deg, #3b82f6, #60a5fa)' : '#e5e7eb',
          borderColor: canDecrease ? '#3b82f6' : '#d1d5db',
          color: canDecrease ? 'white' : '#9ca3af',
          cursor: canDecrease ? 'pointer' : 'not-allowed',
          opacity: canDecrease ? 1 : 0.5
        }}
        onMouseEnter={(e) => {
          if (canDecrease) {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (canDecrease) {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }
        }}
        aria-label="Smanji slova"
        title="Smanji slova"
      >
        A-
      </button>

      {/* A Normalno */}
      <button
        onClick={resetFontSize}
        style={{
          ...buttonBaseStyle,
          background: fontSize === 'normal' ? 'linear-gradient(135deg, #22c55e, #4ade80)' : 'linear-gradient(135deg, #f59e0b, #fbbf24)',
          borderColor: fontSize === 'normal' ? '#22c55e' : '#f59e0b',
          color: 'white',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = fontSize === 'normal' 
            ? '0 4px 12px rgba(34, 197, 94, 0.4)'
            : '0 4px 12px rgba(245, 158, 11, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = 'none';
        }}
        aria-label="Normalna veličina slova"
        title="Normalna veličina slova"
      >
        A
      </button>

      {/* A+ Povećaj */}
      <button
        onClick={increaseFontSize}
        disabled={!canIncrease}
        style={{
          ...buttonBaseStyle,
          background: canIncrease ? 'linear-gradient(135deg, #ef4444, #f87171)' : '#e5e7eb',
          borderColor: canIncrease ? '#ef4444' : '#d1d5db',
          color: canIncrease ? 'white' : '#9ca3af',
          cursor: canIncrease ? 'pointer' : 'not-allowed',
          opacity: canIncrease ? 1 : 0.5
        }}
        onMouseEnter={(e) => {
          if (canIncrease) {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (canIncrease) {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }
        }}
        aria-label="Povećaj slova"
        title="Povećaj slova"
      >
        A+
      </button>
    </div>
  );
}
