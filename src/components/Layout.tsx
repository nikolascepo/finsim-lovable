import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Home, Calculator, Phone } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { AccessibilityControls } from './AccessibilityControls';

interface LayoutProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export function Layout({ children, maxWidth = 'xl' }: LayoutProps) {
  const location = useLocation();
  const { t } = useTranslation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname]);
  
  const navItems = [
    { path: '/', icon: Home, label: 'Početna' },
    { path: '/start', icon: GraduationCap, label: 'Otvorite račun' },
    { path: '/simulator', icon: Calculator, label: 'Kalkulator' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-gray-50)', position: 'relative' }}>
      
      {/* Navigation */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '2px solid #e5e7eb',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 2rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Logo */}
          <Link 
            to="/" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem',
              textDecoration: 'none'
            }}
            onClick={() => window.scrollTo(0, 0)}
          >
            <div style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #7e22ce 100%)',
              padding: '10px',
              borderRadius: '14px',
              boxShadow: '0 4px 16px rgba(37, 99, 235, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <GraduationCap style={{ width: '28px', height: '28px', color: 'white' }} />
            </div>
            <span style={{
              fontSize: '1.5rem',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #2563eb, #7e22ce)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              FinSim
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex" style={{ 
            display: 'flex',
            alignItems: 'center', 
            gap: '0.5rem' 
          }}>
            {/* Accessibility Controls - BEFORE nav items */}
            <AccessibilityControls />
            
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => window.scrollTo(0, 0)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    background: isActive ? 'linear-gradient(135deg, #dbeafe, #f3e8ff)' : 'transparent',
                    color: isActive ? '#1d4ed8' : '#4b5563',
                    fontWeight: isActive ? 700 : 600,
                    fontSize: '1rem',
                    border: isActive ? '2px solid #93c5fd' : '2px solid transparent',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = '#f3f4f6';
                      e.currentTarget.style.color = '#1f2937';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#4b5563';
                    }
                  }}
                >
                  <Icon style={{ width: '20px', height: '20px' }} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden" style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        borderTop: '2px solid #e5e7eb',
        boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.05)',
        padding: '0.5rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => window.scrollTo(0, 0)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.25rem',
                  padding: '0.75rem 1rem',
                  textDecoration: 'none',
                  borderRadius: '12px',
                  background: isActive ? 'linear-gradient(135deg, #dbeafe, #f3e8ff)' : 'transparent',
                  minWidth: '70px'
                }}
              >
                <Icon 
                  style={{ 
                    width: '24px', 
                    height: '24px',
                    color: isActive ? '#1d4ed8' : '#6b7280'
                  }} 
                />
                <span style={{ 
                  fontSize: '0.75rem',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? '#1d4ed8' : '#6b7280'
                }}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>
        {children}
      </main>
    </div>
  );
}