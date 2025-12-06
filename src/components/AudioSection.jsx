import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export function AudioSection({ text, title = "Poslušaj objašnjenje", audioUrl }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [useCustomAudio, setUseCustomAudio] = useState(false);
  const audioRef = useRef(null);

  // Check if custom audio is available - only if audioUrl is provided
  useEffect(() => {
    if (audioUrl) {
      // Try to create audio element to check if file exists
      const testAudio = new Audio();
      testAudio.src = audioUrl;
      
      testAudio.addEventListener('canplaythrough', () => {
        setUseCustomAudio(true);
        console.log('✅ Custom audio loaded successfully:', audioUrl);
      }, { once: true });
      
      testAudio.addEventListener('error', (e) => {
        setUseCustomAudio(false);
        console.warn('⚠️ Custom audio not available, using TTS fallback');
        console.log('📁 Audio file would be at:', audioUrl);
      }, { once: true });

      // Start loading
      testAudio.load();
    } else {
      // No audioUrl provided, use TTS directly
      setUseCustomAudio(false);
    }
  }, [audioUrl]);

  const speak = () => {
    // If custom audio URL is provided AND loaded successfully, use it
    if (audioUrl && useCustomAudio) {
      if (isSpeaking) {
        // Stop audio
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
        setIsSpeaking(false);
        return;
      }

      // Play custom audio
      if (!audioRef.current) {
        audioRef.current = new Audio(audioUrl);
        audioRef.current.onended = () => setIsSpeaking(false);
        audioRef.current.onerror = (e) => {
          console.error('Audio playback error:', e);
          setIsSpeaking(false);
          setUseCustomAudio(false); // Fallback to TTS next time
        };
      }
      
      audioRef.current.play().catch(err => {
        console.error('Failed to play audio:', err);
        setIsSpeaking(false);
        setUseCustomAudio(false);
      });
      setIsSpeaking(true);
      return;
    }

    // Otherwise use text-to-speech (existing logic)
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pl-PL'; // Polish language
      utterance.rate = 0.9;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const plVoice = voices.find(v => v.lang.includes('pl'));
      if (plVoice) {
        utterance.voice = plVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <button
      onClick={speak}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem 2rem',
        background: isSpeaking 
          ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' 
          : 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '16px',
        fontSize: '1.125rem',
        fontWeight: '700',
        cursor: 'pointer',
        boxShadow: isSpeaking
          ? '0 8px 24px rgba(16, 185, 129, 0.4)'
          : '0 8px 24px rgba(139, 92, 246, 0.4)',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = isSpeaking
          ? '0 12px 32px rgba(16, 185, 129, 0.5)'
          : '0 12px 32px rgba(139, 92, 246, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = isSpeaking
          ? '0 8px 24px rgba(16, 185, 129, 0.4)'
          : '0 8px 24px rgba(139, 92, 246, 0.4)';
      }}
      aria-label={isSpeaking ? 'Zaustavi čitanje' : title}
      title={isSpeaking ? 'Zaustavi čitanje' : title}
    >
      {/* Animated background pulse when speaking */}
      {isSpeaking && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(255, 255, 255, 0.2)',
          animation: 'pulse 2s ease-in-out infinite',
          borderRadius: '16px'
        }} />
      )}
      
      {/* Icon with animation */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '36px',
        height: '36px',
        background: 'rgba(255, 255, 255, 0.2)',
        borderRadius: '10px',
        transition: 'transform 0.3s ease'
      }}>
        {isSpeaking ? (
          <Pause style={{ width: '20px', height: '20px' }} />
        ) : (
          <Play style={{ width: '20px', height: '20px', marginLeft: '2px' }} />
        )}
      </div>
      
      {/* Text */}
      <span style={{ position: 'relative', zIndex: 1 }}>
        {isSpeaking ? 'Zaustavi čitanje' : title}
      </span>
      
      {/* Sound waves animation when speaking */}
      {isSpeaking && (
        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '3px',
          marginLeft: '0.5rem'
        }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: '3px',
                height: '16px',
                background: 'white',
                borderRadius: '2px',
                animation: `wave 0.8s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      )}
      
      {/* Add keyframes for animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
        
        @keyframes wave {
          0%, 100% {
            height: 8px;
          }
          50% {
            height: 20px;
          }
        }
      `}</style>
    </button>
  );
}