import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { AudioSection } from '../components/AudioSection';
import { 
  User, 
  Briefcase, 
  Heart,
  Users,
  CheckCircle,
  ArrowRight,
  Calculator,
  Shield,
  Banknote,
  UserX,
  AlertCircle,
  Clock
} from 'lucide-react';

const profiles = [
  {
    id: 'minimal-wage',
    name: 'Minimalna zarada',
    icon: Banknote,
    color: '#3b82f6',
    lightColor: '#dbeafe',
    description: 'Osoba sa minimalnom zaradom'
  },
  {
    id: 'material-security',
    name: 'Materijalno obezbjeđenje',
    icon: Shield,
    color: '#22c55e',
    lightColor: '#dcfce7',
    description: 'Osoba sa materijalnim obezbjeđenjem'
  },
  {
    id: 'disability-pension',
    name: 'Lična invalidnina',
    icon: Heart,
    color: '#a855f7',
    lightColor: '#f3e8ff',
    description: 'Osoba sa ličnom invalidninom'
  },
  {
    id: 'care-allowance',
    name: 'Dodatak za njegu i pomoć',
    icon: Users,
    color: '#ec4899',
    lightColor: '#fce7f3',
    description: 'Osoba sa dodatkom za njegu i pomoć'
  },
  {
    id: 'unemployment-benefit',
    name: 'Naknada za nezaposlene',
    icon: UserX,
    color: '#f59e0b',
    lightColor: '#fef3c7',
    description: 'Osoba sa naknadom za nezaposlene'
  }
];

const stepsData = {
  'minimal-wage': [
    'Posjetite bilo koju banku koja nudi ovu uslugu',
    'Donesite ličnu kartu i potvrdu o minimalnoj zaradi',
    'Izaberite tip transakcijskog računa',
    'Potpišite ugovor o otvaranju računa',
    'Aktivirajte internet bankarstvo i preuzmite platnu karticu'
  ],
  'material-security': [
    'Posjetite bilo koju banku koja nudi ovu uslugu',
    'Donesite ličnu kartu i potvrdu o materijalnom obezbjeđenju',
    'Izaberite tip transakcijskog računa',
    'Potpišite ugovor o otvaranju računa',
    'Aktivirajte internet bankarstvo i preuzmite platnu karticu'
  ],
  'disability-pension': [
    'Posjetite bilo koju banku koja nudi ovu uslugu',
    'Donesite ličnu kartu i potvrdu o ličnoj invalidnini',
    'Izaberite tip transakcijskog računa',
    'Potpišite ugovor o otvaranju računa',
    'Aktivirajte internet bankarstvo i preuzmite platnu karticu'
  ],
  'care-allowance': [
    'Posjetite bilo koju banku koja nudi ovu uslugu',
    'Donesite ličnu kartu i potvrdu o dodatku za njegu i pomoć',
    'Izaberite tip transakcijskog računa',
    'Potpišite ugovor o otvaranju računa',
    'Aktivirajte internet bankarstvo i preuzmite platnu karticu'
  ],
  'unemployment-benefit': [
    'Posjetite bilo koju banku koja nudi ovu uslugu',
    'Donesite ličnu kartu i potvrdu o naknadi za nezaposlene',
    'Izaberite tip transakcijskog računa',
    'Potpišite ugovor o otvaranju računa',
    'Aktivirajte internet bankarstvo i preuzmite platnu karticu'
  ]
};

const rightsData = {
  'minimal-wage': [
    'Otvaranje, vođenje i zatvaranje računa - potpuno besplatno',
    'Uplata i podizanje gotovine u banci ili na bankomatu - besplatno',
    'Prvih 10 domaćih platnih transakcija svakog mjeseca - potpuno besplatno',
    'Platna kartica za kupovinu i podizanje novca - besplatna',
    'Jasne informacije o uslovima korišćenja i naknadama - u banci i online'
  ],
  'material-security': [
    'Otvaranje, vođenje i zatvaranje računa - potpuno besplatno',
    'Uplata i podizanje gotovine u banci ili na bankomatu - besplatno',
    'Prvih 10 domaćih platnih transakcija svakog mjeseca - potpuno besplatno',
    'Platna kartica za kupovinu i podizanje novca - besplatna',
    'Jasne informacije o uslovima korišćenja i naknadama - u banci i online'
  ],
  'disability-pension': [
    'Otvaranje, vođenje i zatvaranje računa - potpuno besplatno',
    'Uplata i podizanje gotovine u banci ili na bankomatu - besplatno',
    'Prvih 10 domaćih platnih transakcija svakog mjeseca - potpuno besplatno',
    'Platna kartica za kupovinu i podizanje novca - besplatna',
    'Jasne informacije o uslovima korišćenja i naknadama - u banci i online'
  ],
  'care-allowance': [
    'Otvaranje, vođenje i zatvaranje računa - potpuno besplatno',
    'Uplata i podizanje gotovine u banci ili na bankomatu - besplatno',
    'Prvih 10 domaćih platnih transakcija svakog mjeseca - potpuno besplatno',
    'Platna kartica za kupovinu i podizanje novca - besplatna',
    'Jasne informacije o uslovima korišćenja i naknadama - u banci i online'
  ],
  'unemployment-benefit': [
    'Otvaranje, vođenje i zatvaranje računa - potpuno besplatno',
    'Uplata i podizanje gotovine u banci ili na bankomatu - besplatno',
    'Prvih 10 domaćih platnih transakcija svakog mjeseca - potpuno besplatno',
    'Platna kartica za kupovinu i podizanje novca - besplatna',
    'Jasne informacije o uslovima korišćenja i naknadama - u banci i online'
  ]
};

export function QuickStartPage() {
  const navigate = useNavigate();
  const [selectedProfile, setSelectedProfile] = useState(null);
  const profileRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Load from localStorage
    const saved = localStorage.getItem('selectedProfile');
    if (saved) {
      setSelectedProfile(saved);
    }
  }, []);

  const handleProfileSelect = (profileId) => {
    setSelectedProfile(profileId);
    localStorage.setItem('selectedProfile', profileId);
    
    // Smooth scroll to content after a short delay
    setTimeout(() => {
      if (profileRef.current) {
        profileRef.current.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }, 100);
  };

  const selectedProfileData = profiles.find(p => p.id === selectedProfile);

  return (
    <Layout>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        {/* Audio Instruction at the top */}
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
          <AudioSection 
            audioUrl="/audio/objasnjenje.m4a"
            text="Dobrodošli na stranicu za otvaranje bankovnog računa. Da biste nastavili, potrebno je da kliknete mišem na vašu kategoriju koja najbolje opisuje vašu trenutnu situaciju. Nakon što izaberete svoju kategoriju, sistem će vam automatski prikazati sve potrebne korake za otvaranje bankovnog računa, kao i potpunu listu svih prava, beneficija i mogućnosti koje ostvarujete kao korisnik te kategorije. Svaki korak je jasno označen brojem i detaljno objašnjen, tako da možete lako pratiti ceo proces. Molimo vas da pažljivo pročitate sve informacije koje vam budu prikazane. Ako imate bilo kakvih pitanja, naša podrška je uvek dostupna da vam pomogne."
          />
        </div>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '900',
            background: 'linear-gradient(135deg, #3b82f6, #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem'
          }}>
            Otvorite bankovni račun
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#4b5563', maxWidth: '600px', margin: '0 auto' }}>
            Izaberite vaš profil i saznajte kako brzo otvoriti račun
          </p>
        </div>

        {/* Profile Selection */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          {profiles.map((profile) => {
            const Icon = profile.icon;
            const isSelected = selectedProfile === profile.id;
            
            return (
              <button
                key={profile.id}
                onClick={() => handleProfileSelect(profile.id)}
                style={{
                  background: isSelected ? 'white' : '#f9fafb',
                  border: isSelected ? `3px solid ${profile.color}` : '3px solid #e5e7eb',
                  borderRadius: '20px',
                  padding: '2rem 1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  textAlign: 'center',
                  boxShadow: isSelected ? `0 8px 24px ${profile.color}30` : '0 2px 8px rgba(0,0,0,0.05)'
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                  }
                }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  margin: '0 auto 1rem',
                  background: isSelected ? profile.color : profile.lightColor,
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s'
                }}>
                  <Icon style={{ 
                    width: '40px', 
                    height: '40px', 
                    color: isSelected ? 'white' : profile.color 
                  }} />
                </div>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: '800',
                  color: isSelected ? profile.color : '#1f2937',
                  marginBottom: '0.5rem'
                }}>
                  {profile.name}
                </h3>
                <p style={{ 
                  fontSize: '0.9rem', 
                  color: '#6b7280',
                  margin: 0
                }}>
                  {profile.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Profile Content */}
        {selectedProfile && selectedProfileData && (
          <div 
            ref={profileRef}
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '2.5rem',
              border: `3px solid ${selectedProfileData.color}`,
              boxShadow: `0 12px 32px ${selectedProfileData.color}20`,
              scrollMarginTop: '100px'
            }}
          >
            {/* Steps Section */}
            <div style={{ marginBottom: '3rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <h2 style={{ 
                  fontSize: '1.75rem', 
                  fontWeight: '800',
                  color: selectedProfileData.color,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <CheckCircle style={{ width: '32px', height: '32px' }} />
                  Koraci do računa
                </h2>
                
                {/* Audio button for steps explanation */}
                <AudioSection 
                  audioUrl="/audio/koraci-objasnjenje.m4a"
                  title="Poslušaj detaljno objašnjenje"
                  text="Hajde da vam detaljno objasnim proces otvaranja bankovnog računa za vašu kategoriju. Prvi korak je da posjetite bilo koju banku koja nudi uslugu računa sa osnovnim uslugama. Ne morate da idete u nekuspecijalizovanu banku, bilo koja od većih banaka u Crnoj Gori će vam omogućiti da otvorite ovaj tip računa. Drugi korak je da ponesite sa sobom ličnu kartu ili pasoš, kao i potvrdu o tome da ostvarujete odgovarajuće pravo. Na primer, ako primate materijalnu pomoć, potrebna vam je potvrda od centra za socijalni rad. Treći korak je da u saradnji sa bankarskim službenikom izaberete tip transakcijskog računa koji vam najviše odgovara. Banka će vam objasniti sve dostupne opcije. Četvrti korak je potpis ugovora o otvaranju računa. Pažljivo pročitajte ugovor i slobodno pitajte ako vam nešto nije jasno. Peti i poslednji korak je aktivacija internet bankarstva kako biste mogli da upravljate svojim računom online, kao i preuzimanje platne kartice koju možete koristiti za kupovinu i podizanje novca. Vrlo važno je da znate da nakon što podnesete zahtjev, banka je po zakonu dužna da vam odgovori najkasnije u roku od deset radnih dana. Međutim, postoji mogućnost da banka odbije vaš zahtjev ako već imate drugi račun koji omogućava iste usluge, ali u tom slučaju banka mora jasno i pismeno da navede razlog odbijanja. To je vaše pravo i banka mora da poštuje tu obavezu."
                />
              </div>
              
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {stepsData[selectedProfile].map((step, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1.25rem',
                      background: selectedProfileData.lightColor,
                      borderRadius: '16px',
                      border: `2px solid ${selectedProfileData.color}40`
                    }}
                  >
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: selectedProfileData.color,
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      fontWeight: '900',
                      flexShrink: 0
                    }}>
                      {index + 1}
                    </div>
                    <p style={{ 
                      fontSize: '1.125rem', 
                      margin: 0,
                      color: '#1f2937',
                      fontWeight: '600'
                    }}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Important Information Box */}
            <div style={{ 
              marginBottom: '3rem',
              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
              borderRadius: '20px',
              padding: '2rem',
              border: '3px solid #fbbf24'
            }}>
              <div style={{ 
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <Clock style={{ 
                  width: '32px', 
                  height: '32px', 
                  color: '#92400e',
                  flexShrink: 0,
                  marginTop: '0.25rem'
                }} />
                <div>
                  <h3 style={{ 
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#92400e',
                    marginBottom: '0.75rem'
                  }}>
                    Rok za obradu zahtjeva
                  </h3>
                  <p style={{ 
                    fontSize: '1.125rem',
                    color: '#78350f',
                    margin: 0,
                    lineHeight: '1.6'
                  }}>
                    Nakon što podnese te zahtjev, banka je <strong>dužna da odgovori najkasnije u roku od 10 radnih dana</strong>.
                  </p>
                </div>
              </div>

              <div style={{ 
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem'
              }}>
                <AlertCircle style={{ 
                  width: '32px', 
                  height: '32px', 
                  color: '#92400e',
                  flexShrink: 0,
                  marginTop: '0.25rem'
                }} />
                <div>
                  <h3 style={{ 
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#92400e',
                    marginBottom: '0.75rem'
                  }}>
                    Moguće odbijanje zahtjeva
                  </h3>
                  <p style={{ 
                    fontSize: '1.125rem',
                    color: '#78350f',
                    margin: 0,
                    lineHeight: '1.6'
                  }}>
                    Ako već imate drugi račun koji omogućava iste usluge, banka može odbiti zahtjev – ali <strong>mora jasno i pismeno navesti razlog</strong> odbijanja.
                  </p>
                </div>
              </div>
            </div>

            {/* Rights Section */}
            <div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <h2 style={{ 
                  fontSize: '1.75rem', 
                  fontWeight: '800',
                  color: selectedProfileData.color,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <Shield style={{ width: '32px', height: '32px' }} />
                  Vaša prava i beneficije
                </h2>
                
                {/* Audio button for rights explanation */}
                <AudioSection 
                  audioUrl="/audio/prava-objasnjenje.m4a"
                  title="Poslušaj detaljno objašnjenje"
                  text="Hajde da vam detaljno objasnim sva vaša prava i beneficije koje ostvarujete kao korisnik osnovnog računa sa osnovnim uslugama u Crnoj Gori. Prvo i najvažnije pravo je potpuno besplatno otvaranje, vođenje i zatvaranje računa. To znači da ne morate platiti nijedan euro da otvorite ovaj račun, da ga koristite mjesečno ili godišnje, niti kada budete htjeli da ga zatvorite. Sve je apsolutno besplatno. Drugo pravo je besplatna uplata i podizanje gotovine. Možete uplaćivati novac na svoj račun u banci potpuno besplatno, a takođe možete podizati gotovinu bilo na šalteru u banci bilo na bankomatu bez ikakvih naknada. Treće i veoma važno pravo je da imate prvih deset domaćih platnih transakcija svakog mjeseca potpuno besplatno. To znači da možete platiti račune za struju, vodu, telefon, internet i druge usluge, i prvih deset takvih uplata svaki mjesec neće koštati ništa. Četvrto pravo je besplatna platna kartica. Uz vaš račun dobijate platnu karticu koju možete koristiti za kupovinu u prodavnicama, plaćanje online ili podizanje novca na bankomatima. Kartica je potpuno besplatna i ne plaćate godišnju naknadu za njeno održavanje. Peto pravo je pristup jasnim informacijama o uslovima korišćenja i naknadama. Banka je dužna da vam pruži sve informacije na jasan i razumljiv način, bilo u samoj banci kada razgovarate sa službenicima, bilo online na njihovoj web stranici. Sve ovo su vaša zakonska prava koja svaka banka mora da poštuje. Ako imate dodatnih pitanja ili nejasnoća, slobodno se obratite banci i zatražite dodatna objašnjenja."
                />
              </div>
              
              <div style={{
                display: 'grid',
                gap: '0.75rem'
              }}>
                {rightsData[selectedProfile].map((right, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '1rem',
                      background: '#f9fafb',
                      borderRadius: '12px',
                      border: '2px solid #e5e7eb'
                    }}
                  >
                    <CheckCircle style={{ 
                      width: '24px', 
                      height: '24px', 
                      color: selectedProfileData.color,
                      flexShrink: 0
                    }} />
                    <p style={{ 
                      fontSize: '1.125rem', 
                      margin: 0,
                      color: '#374151',
                      fontWeight: '600'
                    }}>
                      {right}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <button
                onClick={() => navigate('/simulator')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1.25rem 2.5rem',
                  background: `linear-gradient(135deg, ${selectedProfileData.color}, ${selectedProfileData.color}dd)`,
                  color: 'white',
                  border: 'none',
                  borderRadius: '16px',
                  fontSize: '1.375rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  boxShadow: `0 8px 24px ${selectedProfileData.color}40`,
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 12px 32px ${selectedProfileData.color}50`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 8px 24px ${selectedProfileData.color}40`;
                }}
              >
                <Calculator style={{ width: '28px', height: '28px' }} />
                <span>Izračunajte svoje finansije</span>
                <ArrowRight style={{ width: '28px', height: '28px' }} />
              </button>
            </div>
          </div>
        )}

        {/* No Profile Selected Message */}
        {!selectedProfile && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: 'white',
            borderRadius: '24px',
            border: '3px dashed #d1d5db'
          }}>
            <User style={{ 
              width: '64px', 
              height: '64px', 
              color: '#9ca3af',
              margin: '0 auto 1rem'
            }} />
            <p style={{ 
              fontSize: '1.25rem', 
              color: '#6b7280',
              fontWeight: '600'
            }}>
              Izaberite vaš profil da vidite korake i prava
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}