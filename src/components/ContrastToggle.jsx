import React from 'react';
import { useContrast } from '../contexts/ContrastContext';
import { Eye, EyeOff } from 'lucide-react';

export function ContrastToggle() {
  const { highContrast, toggleContrast } = useContrast();

  return (
    <button
      onClick={toggleContrast}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.5rem',
        border: '3px solid',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'all 0.3s',
        fontWeight: '800',
        fontSize: '1.125rem',
        background: highContrast 
          ? 'linear-gradient(135deg, #000000, #1f2937)' 
          : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        borderColor: highContrast ? '#000000' : '#6366f1',
        color: 'white',
        boxShadow: highContrast 
          ? '0 4px 12px rgba(0, 0, 0, 0.5)' 
          : '0 4px 12px rgba(99, 102, 241, 0.3)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = highContrast 
          ? '0 6px 16px rgba(0, 0, 0, 0.6)' 
          : '0 6px 16px rgba(99, 102, 241, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = highContrast 
          ? '0 4px 12px rgba(0, 0, 0, 0.5)' 
          : '0 4px 12px rgba(99, 102, 241, 0.3)';
      }}
      aria-label={highContrast ? 'Isključi visoki kontrast' : 'Uključi visoki kontrast'}
      title={highContrast ? 'Isključi visoki kontrast' : 'Uključi visoki kontrast'}
    >
      {highContrast ? (
        <EyeOff style={{ width: '24px', height: '24px' }} />
      ) : (
        <Eye style={{ width: '24px', height: '24px' }} />
      )}
      <span>{highContrast ? 'Normalan' : 'Kontrast'}</span>
    </button>
  );
}
