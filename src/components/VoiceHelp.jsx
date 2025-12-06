import React from 'react';
import { Info, AlertTriangle, CheckCircle } from 'lucide-react';

export function VoiceHelp() {
  return (
    <div style={{
      background: '#fef3c7',
      padding: '1.5rem',
      borderRadius: '16px',
      border: '3px solid #f59e0b',
      marginTop: '1rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <Info style={{ width: '24px', height: '24px', color: '#f59e0b', flexShrink: 0 }} />
        <div>
          <h4 style={{
            fontSize: '1.125rem',
            color: '#92400e',
            marginBottom: '0.75rem',
            fontWeight: '700'
          }}>
            Zašto glas zvuči robotski?
          </h4>
          <p style={{
            fontSize: '1rem',
            color: '#78350f',
            marginBottom: '1rem',
            lineHeight: '1.7'
          }}>
            Kvalitet glasa zavisi od vašeg uređaja i operativnog sistema:
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gap: '0.75rem',
        paddingLeft: '2.5rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem'
        }}>
          <CheckCircle style={{ width: '20px', height: '20px', color: '#22c55e', flexShrink: 0 }} />
          <div>
            <p style={{
              fontSize: '1rem',
              color: '#166534',
              margin: 0,
              fontWeight: '600'
            }}>
              <strong>Android telefoni (Galaxy, Xiaomi, itd.):</strong>
            </p>
            <p style={{
              fontSize: '0.875rem',
              color: '#166534',
              margin: 0
            }}>
              Koriste Google TTS engine - odličan kvalitet za hrvatski jezik
            </p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem'
        }}>
          <AlertTriangle style={{ width: '20px', height: '20px', color: '#f59e0b', flexShrink: 0 }} />
          <div>
            <p style={{
              fontSize: '1rem',
              color: '#92400e',
              margin: 0,
              fontWeight: '600'
            }}>
              <strong>Windows računari:</strong>
            </p>
            <p style={{
              fontSize: '0.875rem',
              color: '#92400e',
              margin: 0
            }}>
              Microsoft TTS - često robotski za hrvatski jezik
            </p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem'
        }}>
          <AlertTriangle style={{ width: '20px', height: '20px', color: '#f59e0b', flexShrink: 0 }} />
          <div>
            <p style={{
              fontSize: '1rem',
              color: '#92400e',
              margin: 0,
              fontWeight: '600'
            }}>
              <strong>Mac računari:</strong>
            </p>
            <p style={{
              fontSize: '0.875rem',
              color: '#92400e',
              margin: 0
            }}>
              Apple TTS - ograničena podrška za hrvatski jezik
            </p>
          </div>
        </div>
      </div>

      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        background: '#dcfce7',
        borderRadius: '12px',
        border: '2px solid #22c55e'
      }}>
        <p style={{
          fontSize: '1rem',
          color: '#166534',
          margin: 0,
          fontWeight: '600'
        }}>
          💡 <strong>Savjet:</strong> Koristite \"Glas\" dugme iznad da probate različite glasove. 
          Glasovi sa \"Google\" u nazivu su obično najbolji kvalitet.
        </p>
      </div>
    </div>
  );
}