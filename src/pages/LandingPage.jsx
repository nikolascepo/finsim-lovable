import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { BackToTop } from '../components/BackToTop';
import { AudioSection } from '../components/AudioSection';
import { useTranslation } from '../hooks/useTranslation';
import { 
  ArrowRight,
  CheckCircle,
  HelpCircle,
  Shield,
  Users
} from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      {/* Simplified Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px' }}>
        
        {/* TRUST HEADER - Official Badges */}
        <div style={{
          background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)',
          borderRadius: '20px',
          padding: '2rem 2.5rem',
          marginBottom: '3rem',
          border: '3px solid #3b82f6',
          boxShadow: '0 8px 24px rgba(59, 130, 246, 0.15)',
          textAlign: 'center'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '0.75rem'
          }}>
            <Users style={{ width: '32px', height: '32px', color: '#3b82f6' }} />
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e40af' }}>
              Važna informacija
            </span>
          </div>
          <p style={{ 
            margin: 0, 
            fontSize: '1.375rem', 
            color: '#1e40af',
            fontWeight: '600',
            lineHeight: '1.6'
          }}>
            Preko 73.000 korisnika socijalnih davanja u CG nema otvoren bankovni račun, iako imaju pravo na besplatan osnovni račun.
          </p>
        </div>

        {/* HERO SECTION - Simplified */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          {/* Audio Instruction at the top */}
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
            <AudioSection 
              text="U okviru ovog dijela birate vaš profil na osnovu kojeg možete saznati kako zapravo da otvorite račun i koja su vaša prava i mogućnosti. Kliknite na dugme Počni ovdje da započnete proces odabira profila. Sistem će vas voditi korak po korak kroz ceo proces."
            />
          </div>
          
          <h1 style={{ 
            fontSize: '3.5rem',
            marginBottom: '1.5rem',
            color: '#111827',
            lineHeight: '1.2'
          }}>
            Otvorite bankovni račun<br/>
            <span style={{ color: '#3b82f6' }}>Lako i bezbjedno</span>
          </h1>
        </div>

        {/* Q&A SECTION - Instead of Features */}
        <div style={{ marginBottom: '5rem' }}>
          <h2 style={{ 
            textAlign: 'center',
            fontSize: '2.75rem',
            marginBottom: '3rem',
            color: '#111827'
          }}>
            Najčešća pitanja
          </h2>

          <div style={{
            display: 'grid',
            gap: '2rem',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            {/* Q&A 1 */}
            <div style={{
              background: 'white',
              padding: '2.5rem',
              borderRadius: '24px',
              border: '3px solid #dbeafe',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <HelpCircle style={{ width: '28px', height: '28px', color: 'white' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: '1.75rem',
                    color: '#3b82f6',
                    marginBottom: '0.75rem',
                    fontWeight: '800'
                  }}>
                    Šta je osnovni račun?
                  </h3>
                  <p style={{ 
                    fontSize: '1.375rem',
                    color: '#1f2937',
                    lineHeight: '1.7',
                    margin: 0,
                    marginBottom: '1rem'
                  }}>
                    <strong>Odgovor:</strong> Besplatan račun za primanje penzije, invalidnine ili socijalne pomoći. Bez troškova otvaranja i vođenja.
                  </p>
                  <AudioSection 
                    text="Šta je osnovni račun? Osnovni račun je potpuno besplatan bankovni račun namenjen za primanje penzije, invalidnine ili socijalne pomoći. Ovaj račun ne zahteva nikakve troškove za otvaranje, vođenje ili održavanje. Možete primati novac na ovaj račun bez ikakvih naknada. Dodatno, dobijate besplatnu platnu karticu koju možete koristiti za podizanje novca ili plaćanje u prodavnicama. Ovaj račun je dizajniran da bude dostupan svima, a posebno starijim osobama i onima sa invaliditetom."
                  />
                </div>
              </div>
            </div>

            {/* Q&A 2 */}
            <div style={{
              background: 'white',
              padding: '2.5rem',
              borderRadius: '24px',
              border: '3px solid #dcfce7',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #22c55e, #4ade80)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <HelpCircle style={{ width: '28px', height: '28px', color: 'white' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: '1.75rem',
                    color: '#22c55e',
                    marginBottom: '0.75rem',
                    fontWeight: '800'
                  }}>
                    Koliko košta?
                  </h3>
                  <p style={{ 
                    fontSize: '1.375rem',
                    color: '#1f2937',
                    lineHeight: '1.7',
                    margin: 0,
                    marginBottom: '1rem'
                  }}>
                    <strong>Odgovor:</strong> 0€ - potpuno besplatno. Nema naknada za otvaranje, vođenje ili platnu karticu.
                  </p>
                  <AudioSection 
                    text="Koliko košta osnovni račun? Odgovor je jednostavan: nula eura, potpuno je besplatno! Ne postoje nikakve naknade za otvaranje računa. Ne plaćate ništa za vođenje računa na mesečnom ili godišnjem nivou. Platna kartica koja dolazi uz račun je takođe potpuno besplatna. Nema skrivenih troškova niti naknada koje treba da platite. Ovo je savršeno rešenje za sve koji primaju penziju, invalidninu, materijalnu pomoć ili naknadu za nezaposlene. Sve usluge osnovnog računa su potpuno besplatne."
                  />
                </div>
              </div>
            </div>

            {/* Q&A 3 */}
            <div style={{
              background: 'white',
              padding: '2.5rem',
              borderRadius: '24px',
              border: '3px solid #e9d5ff',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #a855f7, #c084fc)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <HelpCircle style={{ width: '28px', height: '28px', color: 'white' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: '1.75rem',
                    color: '#a855f7',
                    marginBottom: '0.75rem',
                    fontWeight: '800'
                  }}>
                    Da li mogu ja to?
                  </h3>
                  <p style={{ 
                    fontSize: '1.375rem',
                    color: '#1f2937',
                    lineHeight: '1.7',
                    margin: 0,
                    marginBottom: '1rem'
                  }}>
                    <strong>Odgovor:</strong> Da! Svako može otvoriti račun. Pomoći ćemo vam korak po korak. Ne trebate nikakvo posebno znanje.
                  </p>
                  <AudioSection 
                    text="Da li mogu ja to? Naravno da možete! Svaka osoba može otvoriti osnovni račun, bez obzira na godine, obrazovanje ili tehničko znanje. Ne morate biti vešti sa računarom ili mobilnim telefonom. Ne trebate nikakvo posebno znanje o bankama ili finansijama. Mi ćemo vas voditi korak po korak kroz ceo proces. Naš tim je ovde da vam pomogne i odgovori na sva vaša pitanja. Proces je jednostavan i prilagođen svima. Ako znate da razgovarate i čitate, to je sve što vam treba. Pomoći ćemo vam od početka do kraja!"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FINAL CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          padding: '4rem 2rem',
          borderRadius: '24px',
          border: '4px solid #3b82f6',
          boxShadow: '0 12px 32px rgba(59, 130, 246, 0.2)',
          textAlign: 'center'
        }}>
          <h2 style={{ 
            fontSize: '2.75rem',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            Gotov za početak?
          </h2>
          
          <p style={{
            fontSize: '1.5rem',
            color: 'white',
            marginBottom: '2.5rem',
            fontWeight: '600'
          }}>
            Kliknite na dugme ispod da započnete proces otvaranja računa:
          </p>

          {/* Large CTA Button */}
          <button
            onClick={() => navigate('/start')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1.5rem 3rem',
              fontSize: '1.75rem',
              fontWeight: '800',
              background: 'white',
              color: '#3b82f6',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              boxShadow: '0 12px 32px rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 16px 40px rgba(255, 255, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(255, 255, 255, 0.3)';
            }}
          >
            <CheckCircle style={{ width: '32px', height: '32px' }} />
            <span>Počni ovdje</span>
            <ArrowRight style={{ width: '32px', height: '32px' }} />
          </button>
        </div>

      </div>

      <BackToTop />
    </Layout>
  );
}