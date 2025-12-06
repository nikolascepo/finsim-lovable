# 🎬 FinSim - Kompletan Opis Aplikacije i Video Scenariji

## 📱 PREGLED APLIKACIJE

**FinSim** je edukativna finansijska simulaciona aplikacija dizajnirana za osobe sa niskim primanjima u Crnoj Gori (korisnici socijalne pomoći, invalidnine, materijalne zaštite, nezaposleni, minimalne zarade). Cilj aplikacije je da educira korisnike o otvaranju osnovnog platnog računa u banci, njihovim pravima, te da im pomogne da planiraju mjesečni budžet.

---

## 🗺️ STRUKTURA I NAVIGACIJA

### **Redoslijed navigacije:**
1. **Početna stranica** (Landing Page) - `/`
2. **Koraci** (Steps Page) - `/koraci`
3. **Profil** (Profile Page) - `/profil`
4. **Prava** (Rights Page) - `/prava` ⚠️ **ZAKLJUČANO bez profila**
5. **Simulator** (Simulator Page) - `/simulator` ⚠️ **ZAKLJUČANO bez profila**

### **Zaštita pristupa:**
- Korisnik **mora odabrati kategoriju na profilu** da bi pristupio stranicama "Prava" i "Simulator"
- Ako pokuša pristupiti zaključanim stranicama, automatski se preusmjerava na Profile Page
- Odabir se čuva u `localStorage` kao `selectedProfile`

---

## 🎨 DIZAJN KARAKTERISTIKE

### **Premium Design System:**
- **Glassmorphism efekti** - prozirne kartice sa blur efektom
- **Gradient sistemi** - multi-layered gradijenti za svaku kategoriju
- **Animacije** - fade-in, slide-up, floating efekti, pulse-glow
- **Color palette:**
  - **Primary (Blue)**: Minimalna zarada, glavni elementi
  - **Secondary (Purple)**: Dodatak za njegu i pomoć
  - **Accent (Green)**: Materijalno obezbjeđenje
  - **Danger (Red)**: Lična invalidnina
  - **Warning (Orange)**: Naknada za nezaposlene
- **Mobile-first dizajn** - testiran do 360px širine
- **Accessibility-first pristup** - kontrast, fokus stanja, ARIA atributi

### **Komponente i Features:**
- **Layout komponenta** - navigacija, footer, konzistentan layout
- **BackToTop button** - smooth scroll na vrh
- **Language Switcher** - ME/EN dvojezičnost (zastavice u header-u)
- **Text-to-Speech Toolbar** - draggable floating toolbar sa TTS funkcionalnosti
- **ChatBot** - AI asistent sa voice input, TTS, FAQ sistemom
- **VideoPlayer** - custom video player sa kontrolama (play/pause, mute, fullscreen, rotate)

---

## 📄 DETALJNI OPIS STRANICA

### 1️⃣ **LANDING PAGE** (`/`)

**Svrha:** Uvod u aplikaciju, objašnjenje šta je osnovni platni račun i zašto je važan.

**Sadržaj:**
- **Warning banner** - upozorenje da je ovo edukativna aplikacija, ne pravi bankovni sistem
- **Hero sekcija** - naslov, podnaslov, glavni CTA button "Započni sada"
- **Video Player #1** - Introductory video (vidi VIDEO #1 ispod)
- **3 Feature kartice:**
  1. **"Saznaj svoje opcije"** (Target ikona) - brzo učenje o osnovnom računu
  2. **"Zaštićen pristup"** (Shield ikona) - tvoja prava su zaštićena
  3. **"Simuliraj troškove"** (Calculator ikona) - vidi koliko ćeš potrošiti
- **Stats sekcija** - 3 statistike kartice:
  - "100% Besplatno" - nema skrivenih naknada
  - "5 Min Setup" - brzo i jednostavno
  - "Zaštićena Prava" - zagarantovana zakonom
- **How it Works sekcija** - 3 koraka:
  1. Pogledaj korake
  2. Odaberi profil
  3. Simuliraj troškove
- **CTA sekcija** - poziv na akciju sa buttonima za "Započni putovanje" i "Saznaj više"

**Navigacija:**
- Button "Započni sada" → `/koraci`
- Button "Započni putovanje" → `/koraci`
- Button "Saznaj više" → `/profil`

---

### 2️⃣ **STEPS PAGE** (`/koraci`)

**Svrha:** Detaljni vodič kroz 4 koraka za otvaranje osnovnog platnog računa u banci.

**Sadržaj:**
- **Header** - "Koraci za otvaranje računa u banci" + subtitle
- **Video Player #2** - Kako otvoriti račun video (vidi VIDEO #2 ispod)
- **Timeline sa 4 koraka** - vertical timeline (desktop) sa interaktivnim karticama:

#### **KORAK 1: Pripremi potrebne dokumente**
- **Ikona:** FileText (plava)
- **Šta treba uraditi:**
  - Lična karta ili pasoš
  - Rješenje o naknadi (invalidnina, materijalno obezbjeđenje, itd.)
  - Dokaz o adresi stanovanja (račun za struju ili vodu)
  - JMBG (Jedinstveni matični broj građana)
- **Korisni savjeti:**
  - Napravi kopije svih dokumenata za svoju evidenciju
  - Provjeri da su dokumenti važeći i nije im istekao rok

#### **KORAK 2: Idi u banku i zatraži osnovni platni račun**
- **Ikona:** CreditCard (purple)
- **Šta treba uraditi:**
  - Pitaj za "osnovni platni račun" - to je najjeftinija opcija
  - Objasni da primaš socijalnu naknadu ili invalidninu
  - Pitaj o svim troškovima - nema skrivenih naknada
  - Zatraži da ti objasne svaku stavku u ugovoru
- **Korisni savjeti:**
  - Ne potpisuj ništa ako ne razumiješ
  - Možeš povesti nekoga sa sobom za podršku
  - Zatraži pisani pregled svih troškova

#### **KORAK 3: Potpiši ugovor i aktiviraj račun**
- **Ikona:** UserCheck (zelena)
- **Šta treba uraditi:**
  - Pročitaj cijeli ugovor prije potpisivanja
  - Zatraži kopiju ugovora za sebe
  - Dobiješ broj računa (IBAN)
  - Postavi PIN kod za karticu (ako dobijaš karticu)
- **Korisni savjeti:**
  - Zapamti ili zapiši svoj PIN negdje sigurno
  - Nikada ne dijeli PIN ni sa kim - ni sa bankarom!
  - Zadrži svu dokumentaciju na sigurnom mjestu

#### **KORAK 4: Dostavi broj računa instituciji**
- **Ikona:** CheckCircle (narandžasta)
- **Šta treba uraditi:**
  - Idi u instituciju koja ti isplaćuje naknadu (Centar za socijalni rad, Fond PIO, itd.)
  - Dostavi im broj svog računa (IBAN)
  - Pitaj kada možeš očekivati prvu uplatu
  - Zatraži potvrdu o prijemu dokumentacije
- **Korisni savjeti:**
  - Prvo plaćanje može potrajati, budi strpljiv
  - Redovno provjeri stanje računa
  - Čuvaj sve potvrde o obrađenim zahtjevima

- **Navigacija između koraka** - "Prethodni korak" / "Sljedeći korak" buttoni
- **Brzi podsjetnik kartica** - sa opcijama za:
  - **Preuzmi sliku** - exportuje kao PNG
  - **Odštampaj** - window.print()
  - **Podijeli** - Web Share API ili clipboard
- **Navigacija buttoni:**
  - "Nazad na početnu" → `/`
  - "Kreiraj svoj profil" → `/profil`

---

### 3️⃣ **PROFILE PAGE** (`/profil`)

**Svrha:** Korisnik bira svoju kategoriju (profil) i unosi mjesečni prihod. Ovo omogućava pristup zaštićenim stranicama.

**Sadržaj:**
- **Header** - "Odaberi svoj profil" + subtitle
- **Video Player #3** - Kako odabrati profil (vidi VIDEO #3 ispod)
- **5 Profil kartica** - svaka sa svojom ikonom i bojom:

#### **1. Korisnik minimalne zarade** (Plava)
- **Ikona:** Briefcase
- **Default prihod:** 600€
- **Opis:** Primanje minimalne zarade – važno je da novac potraje do kraja mjeseca uz plaćanje osnovnih troškova.

#### **2. Korisnik materijalnog obezbjeđenja** (Zelena)
- **Ikona:** Wallet
- **Default prihod:** 320€
- **Opis:** Materijalno obezbjeđenje kao glavni izvor prihoda – fokus na osnovne životne troškove i račune.

#### **3. Korisnik lične invalidnine** (Crvena)
- **Ikona:** Heart
- **Default prihod:** 320€
- **Opis:** Lična invalidnina, uz moguće dodatne troškove liječenja i pomoći u svakodnevnom životu.

#### **4. Korisnik dodatka za njegu i pomoć** (Purple)
- **Ikona:** HandHeart
- **Default prihod:** 320€
- **Opis:** Dodatak za njegu i pomoć – dio sredstava ide na brigu, njegu i podršku u svakodnevnim aktivnostima.

#### **5. Korisnik naknade za nezaposlene** (Narandžasta)
- **Ikona:** Briefcase
- **Default prihod:** 320€
- **Opis:** Naknada za nezaposlene – potrebno je pažljivo rasporediti novac na račune, hranu i traženje posla.

- **Interakcija:**
  - Klik na karticu → selektuje profil, puni input sa default prihod
  - Auto-scroll do "Nastavi dalje" sekcije
  
- **"Prilagodi mjesečni prihod" sekcija** (nakon odabira profila):
  - Input field za custom iznos
  - Info kartica sa objašnjenjem zašto prilagoditi iznos
  
- **"Nastavi dalje" sekcija** (nakon odabira profila):
  - Display card sa odabranim profilom
  - "Nastavi na Prava" button → `/prava`
  - Info: "Nakon što nastaviš, možeš pristupiti svim stranicama aplikacije"

- **Navigacija:**
  - "Nazad na korake" → `/koraci`
  - "Nastavi na Prava" → `/prava` (samo ako je profil odabran)

---

### 4️⃣ **RIGHTS PAGE** (`/prava`) ⚠️ **ZAŠTIĆENO**

**Svrha:** Educira korisnike o njihovim pravima kao vlasnici osnovnog platnog računa.

**Pristup:** Mora biti odabran profil, inače redirect na `/profil`

**Sadržaj:**
- **Warning banner** - "Zaštićeno pravima" - tvoja prava su zagarantovana zakonom
- **Header** - "Tvoja prava" + subtitle
- **Video Player #4** - Razumijevanje prava (vidi VIDEO #4 ispod)
- **6 Prava kartica** - accordion stil sa detaljima:

#### **1. Pravo na pristup**
- **Ikona:** UserCheck (plava)
- **Opis:** Svako ima pravo na osnovni platni račun - bez obzira na finansijsku situaciju, kreditnu istoriju ili bilo koje druge okolnosti.
- **Šta to znači:**
  - Banka ne smije odbiti tvoj zahtjev
  - Ne mogu tražiti minimalan depozit
  - Ne provjeru kreditnu istoriju
  - Proces je isti za sve

#### **2. Pravo na informacije**
- **Ikona:** Info (zelena)
- **Opis:** Imaš pravo da dobiješ jasne i razumljive informacije o svim troškovima, uslovima i procedurama.
- **Šta to znači:**
  - Sve naknade moraju biti jasno navedene
  - Objašnjenje na jeziku koji razumiješ
  - Pisana dokumentacija
  - Pravo na pitanja

#### **3. Pravo na besplatne osnovne usluge**
- **Ikona:** CreditCard (ljubičasta)
- **Opis:** Osnovne bankarske usluge moraju biti besplatne ili po minimalnoj cijeni.
- **Šta je besplatno:**
  - Otvaranje računa (0€)
  - Vođenje računa (0€)
  - Platna kartica (0€)
  - Osnovni online banking (0€)
  - Jedno podizanje novca mjesečno (0€)

#### **4. Pravo na zaštitu**
- **Ikona:** Shield (crvena)
- **Opis:** Tvoj račun je zaštićen i ne može biti korišten za isplatu obaveza prije nego što primiš socijalna davanja.
- **Šta to znači:**
  - Naknada ti dolazi na račun
  - Ne mogu ti "uzeti" novac za druge obaveze pre isplate
  - Zaštita od blokiranja računa
  - Pravo na minimalni iznos

#### **5. Pravo na pritužbu**
- **Ikona:** AlertCircle (narandžasta)
- **Opis:** Ako nešto nije u redu, imaš pravo da podneseš pritužbu i da dobiješ odgovor.
- **Gdje se žaliti:**
  - Prvo u banci (15 dana za odgovor)
  - Centralna Banka (CBCG) - cbcg.me
  - Zaštita potrošača
  - Ombudsman

#### **6. Pravo na jednostavnost**
- **Ikona:** Zap (plava)
- **Opis:** Proces otvaranja i korištenja računa mora biti jednostavan i bez komplikacija.
- **Šta to znači:**
  - Minimalna dokumentacija
  - Brz proces (15-30 min)
  - Jednostavno korištenje
  - Podrška i pomoć

- **"Šta ako banka krši moja prava?"** sekcija - step-by-step vodič za pritužbu
- **FAQ Accordion** - često postavljana pitanja o pravima
- **Navigacija:**
  - "Nazad na profil" → `/profil`
  - "Isprobaj simulator troškova" → `/simulator`

---

### 5️⃣ **SIMULATOR PAGE** (`/simulator`) ⚠️ **ZAŠTIĆENO**

**Svrha:** Interaktivni kalkulator koji pomaže korisnicima da planiraju mjesečne troškove vezane za osnovni račun.

**Pristup:** Mora biti odabran profil, inače redirect na `/profil`

**Sadržaj:**
- **Header** - "Simulator troškova" + subtitle sa prihodom iz profila
- **Profile Info Card** - prikazuje odabrani profil i prihod
- **Video Player #5** - Kako koristiti simulator (vidi VIDEO #5 ispod)
- **Interaktivni Simulator** - real-time kalkulacija sa sliderima:

#### **Upotreba računa:**
1. **Podizanje gotovine (ATM)**
   - Slider: 0-10 puta mjesečno
   - Cijena: Prvo podizanje besplatno, ostali 0.50€
   - Real-time prikaz: X puta × 0.50€ = Y€

2. **Plaćanje platnom karticom**
   - Slider: 0-50 puta mjesečno
   - Cijena: 0€ (besplatno)
   - Info: Sve transakcije karticom su besplatne

3. **Online plaćanja**
   - Slider: 0-30 puta mjesečno
   - Cijena: 0€ (besplatno)
   - Info: Online banking je potpuno besplatan

4. **SMS notifikacije**
   - Toggle: DA/NE
   - Cijena: 1€/mjesec ili besplatno (zavisi od banke)

5. **Hitni transferi**
   - Slider: 0-5 puta mjesečno
   - Cijena: 2€ po transferu
   - Info: Obični transferi su besplatni

#### **Real-time Results sekcija:**
- **Ukupni mjesečni troškovi** - velika kartica sa total sumom
- **Procenat od prihoda** - koliko % prihoda odlazi na troškove
- **Breakdown po kategoriji** - vizuelni prikaz (progress bars ili pie chart)
- **Savjeti za uštedu** - dinamički savjeti bazirani na upotrebi:
  - "Pokušaj smanjiti broj podizanja gotovine"
  - "Koristi karticu umjesto gotovine - besplatno je!"
  - "Isključi SMS notifikacije ako koristiš app"

#### **Comparison Table** - poređenje različitih tipova računa:
| Karakteristika | Osnovni račun | Premium račun | Business račun |
|----------------|---------------|---------------|----------------|
| Mjesečna naknada | 0€ | 5-10€ | 15-30€ |
| Kartica | Besplatno | Besplatno | Besplatno |
| ATM podizanje | 1 besplatno | Neograničeno | Neograničeno |
| SMS obavještenja | 1€ | Besplatno | Besplatno |

- **Export Options:**
  - "Sačuvaj rezultate" - screenshot ili PDF
  - "Štampaj plan" - window.print()
  - "Podijeli" - Web Share API

- **Navigacija:**
  - "Nazad na prava" → `/prava`
  - "Počni ispočetka" → `/` (sa clear localStorage opcijom)

---

## 🎭 ACCESSIBILITY FEATURES

### **1. Text-to-Speech Toolbar**
**Lokacija:** Draggable floating toolbar (dolje desno, može se pomjerati)

**Funkcionalnosti:**
- **Play/Pause button** - čita trenutno vidljiv tekst na stranici
- **Speed control** - slider za brzinu govora (0.5x - 2x)
- **Voice selection** - dropdown za odabir glasa (ako dostupno)
- **Highlight toggle** - highlightuje tekst dok čita
- **Drag & drop** - korisnik može pomjeriti toolbar bilo gdje

**Kako radi:**
- Koristi Web Speech API (`window.speechSynthesis`)
- Automatski detektuje jezik (ME/EN) na osnovu LanguageContext
- Čita heading, paragraph, list items po redu
- Highlightuje trenutnu rečenicu žutom bojom
- Pause i resume funkcionalnost

### **2. ChatBot Asistent**
**Lokacija:** Draggable floating button (dolje lijevo)

**Funkcionalnosti:**
- **Floating button** - MessageCircle ikona sa pulsing animacijom
- **Draggable** - korisnik može pomjeriti button gdje hoće
- **Chat window** - otvara se kao modal/popover
- **FAQ sistem** - unaprijed definisani odgovori na česta pitanja:
  - "Šta je osnovni račun?"
  - "Koraci za otvaranje?"
  - "Koja su moja prava?"
  - "Koliko košta?"
  - "Koji dokumenti su potrebni?"
  - "Kako podnosim pritužbu?"
  - "Kako koristiti simulator?"
  
- **Quick Replies** - button chips za brzu navigaciju kroz FAQ
- **Voice Input** - mikrofon button za govorni unos:
  - Web Speech API (`webkitSpeechRecognition`)
  - Live transcription prikazuje se u input fieldu
  - Error handling za mic permissions
  - Visual feedback (pulsing mic ikona kad sluša)
  
- **Text-to-Speech za bot odgovore:**
  - Volume ikona pored svake bot poruke
  - Čita bot odgovor naglas
  - Pause/resume kontrola
  
- **Dvojezičnost:**
  - Automatski prebacuje FAQ na engleski ako je EN jezik
  - Svi odgovori prevedeni na oba jezika
  - Voice recognition podržava oba jezika

**Conversation Flow Example:**
```
🤖 Bot: "Zdravo! 👋 Ja sam FinSim asistent. Kako mogu da vam pomognem?"

[Quick Replies: Osnovni račun | Koraci | Prava | Troškovi]

👤 User: *klikne "Osnovni račun"*

🤖 Bot: "Osnovni račun je specijalan bankovni račun koji je pristupačan svima, bez obzira na kredit ili finansijsku istoriju. 💳

Klučne karakteristike:
• Nema početnih troškova
• Jednostavan proces otvaranja
• Pristup osnovnim bankarskim uslugama
• Zaštićen od diskriminacije"

[Quick Replies: Kako ga otvorim? | Troškovi | Drugo pitanje]
```

### **3. Language Switcher**
**Lokacija:** Header (navigation bar)

**Jezici:**
- **🇲🇪 Crnogorski (ME)** - default
- **🇬🇧 English (EN)**

**Implementacija:**
- LanguageContext sa `useLanguage()` hook
- Sve translations u `/locales/translations.js`
- Automatska promjena za sve tekstove, ChatBot, TTS
- State persists u localStorage kao `language`

### **4. Keyboard Navigation**
- Svi interaktivni elementi su focusable
- Tab order logičan i intuitivan
- Focus states sa outline i glow efektima
- Escape za zatvaranje modala/popovera
- Enter/Space za akcije

### **5. ARIA Atributi**
- `role` atributi za semantičke elemente
- `aria-label` za button bez teksta
- `aria-expanded` za accordion
- `aria-live` za dinamičke promjene (kalkulacija)
- `aria-describedby` za form fields

---

## 🎬 VIDEO SCENARIJI ZA GEMINI STORYBOOK

Sada slijede detaljni scenariji za svaki video placeholder. Svaki scenario sadrži:
- Trajanje videa
- Scene breakdown sa timecodes
- Vizuelni elementi (text overlays, graphics, UI mockups)
- Voiceover/naracija tekst
- Muzika i sound effects sugestije
- Ton i stil

---

## 🎥 VIDEO #1: INTRODUCTORY VIDEO (Landing Page)

**Naslov:** "Dobrodošli u FinSim - Tvoj vodič kroz finansijsku pismenost"

**Gdje se prikazuje:** Landing Page (`/`)

**Trajanje:** 60-90 sekundi

**Ton:** Prijateljski, ohrabrujući, educativan

**Muzika:** Pozitivna, inspirativna background muzika (lagana, ne ometajuća)

---

### 📜 SCENARIO:

#### **SCENE 1: Intro Hook (0:00 - 0:08)**
**Vizuali:**
- Fade in iz crne na FinSim logo (animirani glassmorphism stil)
- Logo se transformiše u animiranu ikonicu novčanika sa srcem
- Text overlay: "FinSim - Finansijska sloboda za sve"
- Background: soft gradient (blue → purple)

**Voiceover (ME):**
> "Da li si ikada osjećao da finansijski sistem nije napravljen za tebe?"

**Voiceover (EN):**
> "Have you ever felt like the financial system wasn't built for you?"

---

#### **SCENE 2: Problem Setup (0:08 - 0:25)**
**Vizuali:**
- Split screen sa 3 personas (ilustracije, ne stock photos):
  1. Mlada žena sa bebom (materijalno obezbjeđenje)
  2. Starija osoba u kolicima (invalidnina)
  3. Mlad muškarac sa laptop-om (nezaposlen, traži posao)
- Text overlays sa stats:
  - "320€ mjesečno" (minimalna naknada)
  - "Bez bankarskog računa"
  - "Nema pristupa osnovnim uslugama"
- Visual graphics: confused emoji, question marks

**Voiceover (ME):**
> "Hiljade ljudi u Crnoj Gori primaju socijalnu pomoć, invalidninu ili materijalnu zaštitu. Ali mnogi ne znaju kako otvoriti bankovni račun ili koje su njihove mogućnosti."

**Voiceover (EN):**
> "Thousands of people in Montenegro receive social benefits, disability payments, or material support. But many don't know how to open a bank account or what their options are."

---

#### **SCENE 3: Solution Intro (0:25 - 0:40)**
**Vizuali:**
- Animated phone mockup koji prikazuje FinSim aplikaciju
- Smooth transition kroz glavne stranice (swipe effect):
  1. Landing page → Hero sekcija
  2. Steps page → Timeline koraka
  3. Profile page → Profile kartice
  4. Simulator page → Kalkulator u akciji
- Text overlays:
  - "100% Besplatno"
  - "Jednostavno"
  - "Za sve"
- Icons animiraju pored telefona: Target, Shield, Calculator

**Voiceover (ME):**
> "FinSim je aplikacija kreirana posebno za tebe. Nauči kako otvoriti osnovni platni račun, saznaj svoja prava, i planiraj mjesečni budžet - sve potpuno besplatno."

**Voiceover (EN):**
> "FinSim is an app created just for you. Learn how to open a basic payment account, discover your rights, and plan your monthly budget - all completely free."

---

#### **SCENE 4: Feature Walkthrough (0:40 - 0:60)**
**Vizuali:**
- 3 animated feature cards pojavljuju se jedan po jedan:

**Card 1 (0:40-0:47):**
- Icon: Target sa animated arrows
- Text: "4 Jednostavna Koraka"
- Mini animation: checklist items se checkaju jedan po jedan
- Visual: Hand holding documents → Bank building → Signature → Checkmark

**Card 2 (0:47-0:54):**
- Icon: Shield sa glow efektom
- Text: "Tvoja Prava Su Zaštićena"
- Mini animation: shield odbija "fees" i "hidden costs" strelice
- Visual: Law book → Rights list → Protected badge

**Card 3 (0:54-0:60):**
- Icon: Calculator sa numbers flying
- Text: "Simuliraj Troškove"
- Mini animation: slider se pomiče, brojevi se ažuriraju live
- Visual: Income → Calculator → Budget breakdown pie chart

**Voiceover (ME):**
> "Sa FinSim-om, naučićeš sve što ti treba za samo 5 minuta. Od pripreme dokumenata, do razumijevanja svojih prava, do planiranja budžeta."

**Voiceover (EN):**
> "With FinSim, you'll learn everything you need in just 5 minutes. From preparing documents, to understanding your rights, to budget planning."

---

#### **SCENE 5: Call to Action (0:60 - 0:80)**
**Vizuali:**
- Full screen: FinSim app mockup sa glowing "Započni sada" button
- Animated elements oko buttona:
  - Sparkles ✨
  - Arrow pointing → button
  - Success stories kao mini cards koji float around (testimonial style bez lica):
    - "Otvorio račun za 20 minuta!"
    - "Sada razumijem svoja prava"
    - "Štedim 15€ mjesečno"
- Final frame: FinSim logo + tagline
  - Text: "FinSim - Finansijska sloboda počinje ovdje"
  - Website URL: finsim.me (ili vaš link)

**Voiceover (ME):**
> "Započni svoje putovanje ka finansijskoj slobodi danas. Klikni 'Započni sada' i saznaj kako možeš otvoriti račun već sutra."

**Voiceover (EN):**
> "Start your journey to financial freedom today. Click 'Get Started' and learn how you can open an account as soon as tomorrow."

---

#### **SCENE 6: Outro (0:80 - 0:90)**
**Vizuali:**
- Fade to FinSim logo sa animated glow
- Text overlay: "Besplatno. Jednostavno. Za sve."
- Social media icons fade in (ako relevantno)
- Website URL

**Voiceover (ME):**
> "FinSim - jer svako zaslužuje pristup finansijskim uslugama."

**Voiceover (EN):**
> "FinSim - because everyone deserves access to financial services."

**Sound Effect:** Soft "success" chime kao pozitivan završetak

---

### 🎨 VISUAL STYLE GUIDE za Video #1:
- **Color Palette:** Koristi FinSim brand boje (blue, purple, green gradients)
- **Font:** Clean, modern sans-serif (Poppins, Inter ili Montserrat)
- **Animation Style:** Smooth, professional, ne prebrzo
- **Graphics:** Flat design ilustracije, ne stock photos (osim ako izuzetno kvalitetne)
- **Transitions:** Fade, slide, smooth morphs - ne abrupt cuts
- **Accessibility:** Subtitles u oba jezika, high contrast text

---

---

## 🎥 VIDEO #2: HOW TO OPEN AN ACCOUNT (Steps Page)

**Naslov:** "Video vodič: Kako otvoriti račun?"

**Gdje se prikazuje:** Steps Page (`/koraci`)

**Trajanje:** 120-150 sekundi (2-2.5 minuta)

**Ton:** Educativan, korak-po-korak vodič, reassuring

**Muzika:** Calm, educational background (poput YouTube tutorial muzike)

---

### 📜 SCENARIO:

#### **SCENE 1: Intro (0:00 - 0:10)**
**Vizuali:**
- Fade in: animated timeline graphic (4 steps sa ikonama)
- Text overlay: "4 Koraka do Tvog Prvog Računa"
- Icons bounce in: FileText → CreditCard → UserCheck → CheckCircle
- Background: clean white sa subtle gradient

**Voiceover (ME):**
> "Otvaranje osnovnog platnog računa je lakše nego što misliš. Slijedi ovih 4 jednostavna koraka i imaćeš račun za manje od sat vremena."

**Voiceover (EN):**
> "Opening a basic payment account is easier than you think. Follow these 4 simple steps and you'll have an account in less than an hour."

---

#### **SCENE 2: KORAK 1 - Dokumenti (0:10 - 0:40)**
**Vizuali:**
- Large "KORAK 1" badge animira in (plava boja)
- Icon: FileText animiran
- Split screen:
  - **Lijeva strana:** Ilustracija stola sa dokumentima naslaganim
  - **Desna strana:** Animated checklist:
    1. ✅ Lična karta/pasoš (animated ID card pojavljuje se)
    2. ✅ Rješenje o naknadi (document sa watermark "Approved")
    3. ✅ Dokaz o adresi (utility bill animacija)
    4. ✅ JMBG (number card)

- **Poseban focus frame (0:25-0:30):**
  - Yellow "PRO TIP" box pojavljuje se:
  - Icon: Lightbulb
  - Text: "Napravi kopije svih dokumenata!"
  - Visual: copy machine animacija

**Voiceover (ME):**
> "Prvi korak: pripremi dokumente. Trebaće ti lična karta ili pasoš, rješenje o naknadi koju primaš, i dokaz o adresi - kao račun za struju ili vodu. Nemoj zaboraviti JMBG. Savjet: napravi kopije svih dokumenata za svoju evidenciju i provjeri da su važeći."

**Voiceover (EN):**
> "Step one: prepare your documents. You'll need an ID or passport, proof of benefits you receive, and proof of address - like an electricity or water bill. Don't forget your JMBG number. Tip: make copies of all documents for your records and check they're valid."

---

#### **SCENE 3: KORAK 2 - Posjeta Banci (0:40 - 0:75)**
**Vizuali:**
- Large "KORAK 2" badge animira in (ljubičasta boja)
- Icon: CreditCard animiran

**Sub-scene A (0:40-0:50): Pripreme:**
- Animated character (simple ilustracija) stoji ispred banke
- Speech bubble pojavljuje se: "Želim osnovni platni račun"
- Text overlay: "NE boj se pitati!"

**Sub-scene B (0:50-0:65): U banci:**
- Split screen:
  - **Lijevo:** Bankar (ilustracija) za šalterom
  - **Desno:** Animated questions bubbles:
    1. "Koliko košta osnovni račun?" → "0€"
    2. "Da li mogu otvoriti račun sa naknadom?" → "DA"
    3. "Koje su dodatne naknade?" → "Jasna lista"

**Sub-scene C (0:65-0:75): PRO TIPS:**
- 3 animated tip cards slide in:
  1. 🚫 "Ne potpisuj ako ne razumiješ"
  2. 👥 "Povedi nekoga za podršku"
  3. 📄 "Traži pisani pregled troškova"

**Voiceover (ME):**
> "Drugi korak: idi u bilo koju banku i jasno reci da želiš osnovni platni račun. To je najjeftinija opcija. Objasni da primaš socijalnu naknadu. Pitaj o svim troškovima - nema tu skrivenih naknada. Važno: nemoj potpisati ništa što ne razumiješ. Možeš povesti nekoga sa sobom, i uvijek zatraži pisani pregled svih troškova."

**Voiceover (EN):**
> "Step two: go to any bank and clearly state you want a basic payment account. This is the cheapest option. Explain that you receive social benefits. Ask about all costs - there are no hidden fees. Important: don't sign anything you don't understand. You can bring someone with you, and always request a written breakdown of all costs."

---

#### **SCENE 4: KORAK 3 - Potpisivanje (0:75 - 0:105)**
**Vizuali:**
- Large "KORAK 3" badge animira in (zelena boja)
- Icon: UserCheck animiran

**Sub-scene A (0:75-0:85): Čitanje ugovora:**
- Animated document se otvara (scroll effect)
- Highlighting key sections:
  - "Troškovi: 0€"
  - "Uslovi korištenja"
  - "Tvoja prava"
- Magnifying glass animacija koja highlightuje važne dijelove

**Sub-scene B (0:85-0:95): Potpisivanje:**
- Hand (ilustracija) potpisuje dokument
- Animated checkmarks pojavljuju se:
  1. ✅ Ugovor potpisan
  2. ✅ Broj računa (IBAN) primljen
  3. ✅ PIN kod postavljen
- Animated credit card pojavljuje se sa "TVOJ RAČUN" tekstom

**Sub-scene C (0:95-0:105): Security Tips:**
- Large "SIGURNOST" badge sa Lock icon
- Animated tips:
  1. 🔐 "Zapamti PIN sigurno"
  2. ❌ "NIKAD ne dijeli PIN" (animated X crosses out sharing icon)
  3. 🗄️ "Čuvaj dokumentaciju na sigurnom mjestu"

**Voiceover (ME):**
> "Treći korak: pročitaj cijeli ugovor prije potpisivanja. Zatraži kopiju za sebe. Dobijaš broj računa - to je tvoj IBAN - i postaviš PIN kod za karticu. Ovo je jako važno: zapamti ili zapiši PIN negdje gdje samo ti znaš. Nikada, ali nikada ne dijeli PIN ni sa kim - čak ni sa bankarom! Zadrži svu dokumentaciju na sigurnom mjestu."

**Voiceover (EN):**
> "Step three: read the entire contract before signing. Request a copy for yourself. You'll receive an account number - that's your IBAN - and set a PIN code for your card. This is very important: memorize or write down your PIN somewhere only you know. Never, ever share your PIN with anyone - not even the banker! Keep all documentation in a safe place."

---

#### **SCENE 5: KORAK 4 - Dostavljanje Broja (0:105 - 0:135)**
**Vizuali:**
- Large "KORAK 4" badge animira in (narandžasta boja)
- Icon: CheckCircle animiran

**Sub-scene A (0:105-0:115): Kuda ići:**
- Animated map sa pinovima:
  - "Centar za socijalni rad"
  - "Fond PIO"
  - "Tvoja institucija"
- Arrow pokazuje put od banke → institucija

**Sub-scene B (0:115-0:125): Šta dostaviti:**
- Animated document handoff:
  - Character (ilustracija) daje papir zvaničniku
  - Papir pokazuje IBAN sa highlighting
- Speech bubble: "Kada mogu očekivati uplatu?"
- Response bubble: "7-14 dana"

**Sub-scene C (0:125-0:135): Timeline i praćenje:**
- Animated timeline:
  - Day 1: "Dostavljeno" ✅
  - Day 3-5: "U obradi" 🔄
  - Day 7-14: "Prva uplata" 💰
- Text overlay: "Redovno provjeri stanje računa"
- Phone mockup sa banking app: "Stanje: 320€ ✅"

**Voiceover (ME):**
> "Četvrti i zadnji korak: idi u instituciju koja ti isplaćuje naknadu - to može biti Centar za socijalni rad ili Fond PIO. Dostavi im broj svog računa - tvoj IBAN. Pitaj kada možeš očekivati prvu uplatu - obično traje 7 do 14 dana. Zatraži potvrdu o prijemu. Budi strpljiv sa prvom uplatom, ali redovno provjeri stanje. Čuvaj sve potvrde."

**Voiceover (EN):**
> "Fourth and final step: go to the institution that pays your benefits - this could be the Social Welfare Center or PIO Fund. Give them your account number - your IBAN. Ask when you can expect the first payment - it usually takes 7 to 14 days. Request confirmation of receipt. Be patient with the first payment, but regularly check your balance. Keep all receipts."

---

#### **SCENE 6: Recap & CTA (0:135 - 0:150)**
**Vizuali:**
- Split screen sa 4 koraka u mini cards:
  1. FileText → "Dokumenti"
  2. CreditCard → "Banka"
  3. UserCheck → "Potpis"
  4. CheckCircle → "Dostavi"
- Animated checkmarks pojavljuju se kod svakog
- Large text overlay: "To je to! Gotovo za manje od 1 sata!"
- Final frame:
  - Success graphic (confetti animation)
  - Text: "Spremni ste za sljedeći korak!"
  - CTA button animation: "Kreiraj svoj profil"

**Voiceover (ME):**
> "I to je to! Samo 4 koraka: pripremi dokumente, idi u banku, potpiši ugovor, i dostavi broj računa. Cijeli proces traje manje od sat vremena. Sad kad znaš korake, vrijeme je da kreiraš svoj profil i vidiš koliko će te sve koštati."

**Voiceover (EN):**
> "And that's it! Just 4 steps: prepare documents, go to the bank, sign the contract, and submit your account number. The whole process takes less than an hour. Now that you know the steps, it's time to create your profile and see how much everything will cost you."

**Sound Effect:** Success chime + light applause

---

### 🎨 VISUAL STYLE GUIDE za Video #2:
- **Color coding:** Svaki korak ima svoju boju (blue, purple, green, orange)
- **Icons:** Koristi iste ikone kao u aplikaciji (Lucide icons stil)
- **Characters:** Simple, friendly ilustracije - diverse representation
- **Emphasis:** Use glow effects, underlines, bold text za ključne informacije
- **Pace:** Ne žuri - daj vremena za svaki korak (15-35 sekundi po koraku)
- **On-screen text:** Repeat key points kao bullet points dok voiceover govori

---

---

## 🎥 VIDEO #3: HOW TO CHOOSE YOUR PROFILE (Profile Page)

**Naslov:** "Kako odabrati svoj profil"

**Gdje se prikazuje:** Profile Page (`/profil`)

**Trajanje:** 90-120 sekundi

**Ton:** Helpful, non-judgmental, empowering

**Muzika:** Soft, supportive background music

---

### 📜 SCENARIO:

#### **SCENE 1: Intro - Zašto Profil (0:00 - 0:15)**
**Vizuali:**
- Fade in: 5 animated profile icons u krugu (rotiraju polako)
- Icons: Briefcase, Wallet, Heart, HandHeart, Briefcase (drugi stil)
- Center text: "Koji profil si TI?"
- Background: soft gradient multicolor (blend svih profil boja)

**Voiceover (ME):**
> "Svako od nas ima različite potrebe i različit prihod. Odabir pravog profila pomaže ti da bolje planiraš budžet i razumiješ gdje ti novac ide svaki mjesec."

**Voiceover (EN):**
> "Each of us has different needs and different income. Choosing the right profile helps you better plan your budget and understand where your money goes each month."

---

#### **SCENE 2: Pregled Profila (0:15 - 0:75)**
**Vizuali:**
Za svaki profil (12 sekundi po profilu):
- Profil kartica se animira in (slide from right)
- Highlight: Ikona, naziv, mjesečni prihod, kratki opis
- Mini animated scenario pored kartice (specific za profil)

**PROFIL 1: Minimalna zarada (0:15-0:27) - PLAVA**
- Animated character: Osoba u radnom odijelu
- Icon: Briefcase sa animated papers
- Text overlay: "600€/mjesec"
- Scenario animation:
  - Income comes in → Split into: Rent (300€) + Food (150€) + Bills (100€) + Savings (50€)
- Key point highlight: "Više novca = Bolje planiranje važno!"

**PROFIL 2: Materijalno obezbjeđenje (0:27-0:39) - ZELENA**
- Animated character: Osoba sa djecom
- Icon: Wallet sa animated money
- Text overlay: "320€/mjesec"
- Scenario animation:
  - Income → Priorities: 1. Hrana 2. Režije 3. Osnovno
- Key point highlight: "Fokus na osnovne troškove"

**PROFIL 3: Lična invalidnina (0:39-0:51) - CRVENA**
- Animated character: Osoba sa invalidskim symbolom
- Icon: Heart pulsing
- Text overlay: "320€/mjesec"
- Scenario animation:
  - Income → Extra costs: Medicine (💊), Therapy (🏥), Equipment (♿)
- Key point highlight: "Dodatni troškovi za zdravlje"

**PROFIL 4: Dodatak za njegu (0:51-0:63) - LJUBIČASTA**
- Animated character: Osoba sa caregiver-om
- Icon: HandHeart sa animated caring gesture
- Text overlay: "320€/mjesec"
- Scenario animation:
  - Income → Split: Personal needs (40%) + Caregiver costs (30%) + Living (30%)
- Key point highlight: "Dio za njegu i podršku"

**PROFIL 5: Naknada nezaposleni (0:63-0:75) - NARANDŽASTA**
- Animated character: Osoba sa laptop-om (job searching)
- Icon: Briefcase sa search magnifying glass
- Text overlay: "320€/mjesec"
- Scenario animation:
  - Income → Temporary: Bills (150€) + Food (120€) + Job search (50€)
- Key point highlight: "Privremeno dok tražiš posao"

**Voiceover (ME):**
> "Evo 5 profila koji pokrivaju većinu situacija u Crnoj Gori. Minimalna zarada od oko 600 eura mjesečno. Materijalno obezbjeđenje, lična invalidnina, dodatak za njegu i pomoć, ili naknada za nezaposlene - sve kreću od oko 320 eura. Svaki profil ima svoje specifične potrebe i prioritete."

**Voiceover (EN):**
> "Here are 5 profiles that cover most situations in Montenegro. Minimum wage of about 600 euros per month. Material security, personal disability, care allowance, or unemployment benefits - all start from around 320 euros. Each profile has its own specific needs and priorities."

---

#### **SCENE 3: Kako Odabrati (0:75 - 0:95)**
**Vizuali:**
- Split screen decision tree:
  - "Šta primaš?" branching diagram:
    - → "Zaposlenje" → Minimalna zarada
    - → "Socijalna pomoć" → Materijalno obezbjeđenje
    - → "Invalidnina" → Lična invalidnina / Dodatak za njegu
    - → "Naknada" → Nezaposleni

- Animated pointer pokazuje kroz odluke
- Text overlay: "Odaberi najbliži profil"

**Sub-scene: Prilagođavanje (0:85-0:95):**
- Animated slider pojavljuje se
- Text: "Prilagodi iznos ako primaš više ili manje"
- Slider kreće od 320€ → pomjera se → 380€
- Text update: "320€ → 380€"

**Voiceover (ME):**
> "Odaberi profil koji najbolje odgovara tvojoj situaciji. Ne brini ako nije tačno isti iznos - možeš prilagoditi mjesečni prihod. Važno je samo da odabereš kategoriju koja ti najbliža, jer će simulator koristiti taj podatak."

**Voiceover (EN):**
> "Choose the profile that best matches your situation. Don't worry if it's not the exact amount - you can adjust your monthly income. It's only important to choose the category closest to you, as the simulator will use that data."

---

#### **SCENE 4: Zašto Je Važno (0:95 - 0:115)**
**Vizuali:**
- 3 animated benefit cards slide in:

**Card 1:**
- Icon: Calculator animiran
- Text: "Personalizovani rezultati"
- Mini animation: Generic results → transform → Personalized results sa checkmark

**Card 2:**
- Icon: Shield animiran
- Text: "Razumijevanje prava"
- Mini animation: Rights list sa highlighting specifičnih prava za tvoj profil

**Card 3:**
- Icon: TrendingUp animiran
- Text: "Bolji budžet"
- Mini animation: Budget pie chart optimizuje se: Red zones → Green zones

**Voiceover (ME):**
> "Zašto je odabir profila važan? Zato što ti daje personalizovane rezultate u simulatoru, pomaže ti da razumiješ prava koja se odnose na tebe, i omogućava ti da bolje planiraš mjesečni budžet."

**Voiceover (EN):**
> "Why is choosing a profile important? Because it gives you personalized results in the simulator, helps you understand the rights that apply to you, and enables you to better plan your monthly budget."

---

#### **SCENE 5: CTA (0:115 - 0:120)**
**Vizuali:**
- Full screen: Animated button sa glow effect
- Text: "Odaberi svoj profil sada"
- 5 mini profile icons animiraju around button (orbiting)
- Sparkles animation
- Final frame: "Sljedeći korak: Saznaj svoja prava!"

**Voiceover (ME):**
> "Spreman si! Odaberi profil koji ti odgovara i nastavi ka razumijevanju tvojih prava."

**Voiceover (EN):**
> "You're ready! Choose the profile that suits you and continue to understanding your rights."

**Sound Effect:** Positive chime

---

### 🎨 VISUAL STYLE GUIDE za Video #3:
- **Inclusive design:** Diverse character illustrations - različite životne situacije
- **Empathy:** Ton treba biti non-judgmental - svaki profil je prikazan sa poštovanjem
- **Color consistency:** Koristi istu color palette kao profile cards u aplikaciji
- **Clarity:** Jasno razlikuj profile - svaki treba biti unique vizuelno
- **Pacing:** Posveti jednako vremena svakom profilu (12 sec each)

---

---

## 🎥 VIDEO #4: UNDERSTANDING YOUR RIGHTS (Rights Page)

**Naslov:** "Razumijevanje tvojih prava"

**Gdje se prikazuje:** Rights Page (`/prava`)

**Trajanje:** 120-150 sekundi

**Ton:** Empowering, informative, "you have rights and they matter"

**Muzika:** Confident, empowering background music

---

### 📜 SCENARIO:

#### **SCENE 1: Intro - Zašto Prava (0:00 - 0:15)**
**Vizuali:**
- Fade in: Animated shield sa glow effect (pulsing)
- Shield transformiše se u 6 mini shields (za svako pravo)
- Background: gradient gold → blue (trust i authority boje)
- Text overlay: "TVOJA PRAVA SU ZAŠTIĆENA"
- Legal badge animation: "⚖️ Zakon o platnim uslugama CG"

**Voiceover (ME):**
> "Kao vlasnik osnovnog platnog računa, nisi samo korisnik - ti imaš zagarantovana prava koja su zaštićena zakonom. Hajde da ih zajedno razumijemo."

**Voiceover (EN):**
> "As a basic payment account holder, you're not just a user - you have guaranteed rights that are protected by law. Let's understand them together."

---

#### **SCENE 2: PRAVO 1 - Pristup (0:15 - 0:35)**
**Vizuali:**
- Large "PRAVO 1" badge (plava)
- Icon: UserCheck sa checkmark animation
- Title: "Pravo na pristup"

**Sub-scene A (0:15-0:22): Problem:**
- Animated scenario:
  - Character ide u banku
  - Banker kaže "NE" (red X)
  - Scenarios: "Nema kredita", "Loša istorija", "Nema posla"
  - All crossed out sa red X

**Sub-scene B (0:22-0:35): Rješenje:**
- Animated scenario:
  - Character ide u drugu banku
  - Banker kaže "DA" (green checkmark) ✅
  - Text overlays:
    - "Banka ne smije odbiti"
    - "Bez obzira na kredit"
    - "Bez obzira na istoriju"
    - "Pravo je TVOJE"
- Shield animation pojavljuje se kao zaštita

**Voiceover (ME):**
> "Prvo i najvažnije pravo: pravo na pristup. Svako ima pravo otvoriti osnovni račun, bez obzira na finansijsku situaciju, kreditnu istoriju, ili bilo šta drugo. Banka ne smije odbiti tvoj zahtjev. To je zakon."

**Voiceover (EN):**
> "First and most important right: the right to access. Everyone has the right to open a basic account, regardless of financial situation, credit history, or anything else. The bank cannot refuse your application. That's the law."

---

#### **SCENE 3: PRAVO 2 - Informacije (0:35 - 0:55)**
**Vizuali:**
- Large "PRAVO 2" badge (zelena)
- Icon: Info sa animated info circles
- Title: "Pravo na informacije"

**Sub-scene A (0:35-0:42): Šta to znači:**
- Animated document se otvara
- Sections highlight:
  - "Troškovi" → "0€" (clearly marked)
  - "Uslovi" → "Jasno napisano"
  - "Procedure" → "Razumljivo"
- Magnifying glass animacija highlightuje clear language

**Sub-scene B (0:42-0:55): U praksi:**
- Split screen:
  - **Lijevo:** "PRIJE" - Konfuzan document sa small print, legalese
    - Character confused 😕
  - **Desno:** "SAD" - Čist document sa clear sections, headings, bullet points
    - Character razumije ✅😊

- Text overlays:
  - "Sve naknade jasno navedene"
  - "Objašnjeno na jeziku koji razumiješ"
  - "Pravo na pitanja"
  - "Pisana dokumentacija"

**Voiceover (ME):**
> "Drugo pravo: pravo na jasne informacije. Sve naknade moraju biti jasno navedene. Objašnjenja na jeziku koji razumiješ. Imaš pravo pitati sve što nije jasno, i dobijaš pisanu dokumentaciju."

**Voiceover (EN):**
> "Second right: the right to clear information. All fees must be clearly stated. Explanations in language you understand. You have the right to ask about anything unclear, and you receive written documentation."

---

#### **SCENE 4: PRAVO 3 - Besplatne Usluge (0:55 - 0:75)**
**Vizuali:**
- Large "PRAVO 3" badge (ljubičasta)
- Icon: CreditCard sa "0€" tag
- Title: "Pravo na besplatne osnovne usluge"

**Animated cost breakdown:**
- Checklist sa animated checkmarks + cijene:
  1. ✅ Otvaranje računa → "0€" (animated from "???" to "0€")
  2. ✅ Vođenje računa → "0€"
  3. ✅ Platna kartica → "0€"
  4. ✅ Online banking → "0€"
  5. ✅ Jedno podizanje mjesečno → "0€"

- Total sum animation:
  - All 0€ values fly together
  - Merge into large "0€ MJESEČNO"
  - Confetti animation 🎉

**Comparison popup (0:68-0:75):**
- Split screen:
  - **OSNOVNI RAČUN:** 0€
  - **PREMIUM RAČUN:** 8€
  - **BUSINESS RAČUN:** 25€
- Arrow pointing: "Ti biraj!"

**Voiceover (ME):**
> "Treće pravo: besplatne osnovne usluge. Otvaranje, vođenje, kartica, online banking - sve je besplatno. Prvo podizanje novca svaki mjesec takođe ne košta. Upoređeno sa drugim računima koji koštaju 8 do 25 eura mjesečno, ovo je ogromna ušteda."

**Voiceover (EN):**
> "Third right: free basic services. Opening, maintenance, card, online banking - all free. The first cash withdrawal each month also costs nothing. Compared to other accounts that cost 8 to 25 euros per month, this is huge savings."

---

#### **SCENE 5: PRAVO 4 - Zaštita (0:75 - 0:95)**
**Vizuali:**
- Large "PRAVO 4" badge (crvena)
- Icon: Shield sa lock animation
- Title: "Pravo na zaštitu"

**Sub-scene A (0:75-0:83): Šta je zaštićeno:**
- Animated scenario:
  - Income dolazi na račun: 320€
  - Various "threats" pokušavaju uzeti novac:
    - "Dugovi" (red danger icon)
    - "Naplate" (red danger icon)
    - "Blokade" (red danger icon)
  - Shield se pojavljuje i blokira sve threats ✋🛡️
  - Text: "ZAŠTIĆENO"

**Sub-scene B (0:83-0:95): Minimum guaranteed:**
- Animated balance display:
  - Starting: 320€
  - Protected amount highlight: 219€ (zeleno)
  - "Minimum garantovan za život"
- Text overlay:
  - "Ne mogu ti 'uzeti' novac prije isplate"
  - "Zaštita od blokiranja"
  - "Pravo na minimum"

**Voiceover (ME):**
> "Četvrto pravo: zaštita. Tvoj račun je zaštićen. Naknada ti dolazi na račun, i ne mogu ti je 'uzeti' za druge obaveze prije nego što primiš isplatu. Postoji zaštita od blokiranja računa, i imaš pravo na minimalni iznos za život."

**Voiceover (EN):**
> "Fourth right: protection. Your account is protected. Your benefits come to your account, and they cannot be 'taken' for other obligations before you receive payment. There is protection from account blocking, and you have the right to a minimum amount for living."

---

#### **SCENE 6: PRAVO 5 - Pritužba (0:95 - 0:115)**
**Vizuali:**
- Large "PRAVO 5" badge (narandžasta)
- Icon: AlertCircle sa megaphone
- Title: "Pravo na pritužbu"

**Animated flow chart:**
1. **Problem nastane** (red warning icon)
   ↓
2. **Prvo: Banka** (bank icon)
   - Character talks to banker
   - "15 dana za odgovor"
   - Scenario A: Riješeno ✅ → END
   - Scenario B: Nije riješeno ❌ → Next step

3. **Drugo: Centralna Banka (CBCG)** (official building icon)
   - Contact info pojavljuje se:
     - 🌐 cbcg.me
     - 📧 info@cbcg.me
     - ☎️ 020/664-444
   - Animated form submission

4. **Treće: Zaštita potrošača** (shield icon)
   - Ministarstvo ekonomije
   - Ombudsman
   - Legal help

**PRO TIP box (0:108-0:115):**
- Animated filing cabinet
- Text: "Čuvaj SVU dokumentaciju!"
- Icons: 📄 Emails, 📝 Contracts, 📸 Photos, 💬 Messages

**Voiceover (ME):**
> "Peto pravo: pritužba. Ako nešto nije u redu, imaš pravo žaliti se. Prvo u banci - oni moraju odgovoriti za 15 dana. Ako to ne riješi problem, možeš se obratiti Centralnoj Banci ili zaštiti potrošača. Važno: čuvaj svu dokumentaciju i prepisku."

**Voiceover (EN):**
> "Fifth right: complaint. If something isn't right, you have the right to complain. First at the bank - they must respond within 15 days. If that doesn't solve the problem, you can contact the Central Bank or consumer protection. Important: keep all documentation and correspondence."

---

#### **SCENE 7: PRAVO 6 - Jednostavnost (0:115 - 0:130)**
**Vizuali:**
- Large "PRAVO 6" badge (plava)
- Icon: Zap (lightning bolt) sa speed lines
- Title: "Pravo na jednostavnost"

**Animated comparison:**
- **PRIJE:** Complex maze sa character struggling to navigate
  - Text: "Komplikovano" ❌
  
- **SAD:** Straight path sa 4 clear steps (koraci iz Steps video)
  - Text: "Jednostavno" ✅

**Benefits highlight:**
- Animated badges pojavljuju se:
  1. "Minimalna dokumenta" (3 documents icon)
  2. "Brz proces" (⏱️ 15-30 min)
  3. "Jednostavno korištenje" (thumb up)
  4. "Podrška dostupna" (helping hand)

**Voiceover (ME):**
> "Šesto pravo: jednostavnost. Cio proces mora biti jednostavan. Minimalna dokumentacija, brz proces od 15 do 30 minuta, lako korištenje, i dostupna pomoć kada ti treba. Finansijske usluge ne moraju biti komplikovane."

**Voiceover (EN):**
> "Sixth right: simplicity. The entire process must be simple. Minimal documentation, quick process of 15 to 30 minutes, easy use, and available help when you need it. Financial services don't have to be complicated."

---

#### **SCENE 8: Recap & Empowerment (0:130 - 0:150)**
**Vizuali:**
- All 6 rights icons animiraju in kao circle:
  - UserCheck → Info → CreditCard → Shield → AlertCircle → Zap
- Each pulses sa svojim bojama
- Center text: "TVOJA PRAVA"
- All icons merge into jedan veliki shield sa checkmark

**Empowerment message:**
- Text overlays (animated):
  - "TI IMAŠ PRAVA"
  - "ONI SU ZAŠTIĆENI ZAKONOM"
  - "KORISTI IH"
  - "NE BOJI SE PITATI"

**Final frame:**
- Success character (ilustracija) sa raised fist (empowered stance)
- Text: "Znanje je moć. Koristi svoja prava."
- CTA: "Sljedeći korak: Simuliraj troškove →"

**Voiceover (ME):**
> "Ovo je šest prava koja imaš kao vlasnik osnovnog računa. Zapamti: ti nisi samo korisnik - ti si vlasnik, i tvoja prava su zaštićena zakonom. Koristi ih. Pitaj. Zahtijevaj. Svako zaslužuje pristup finansijskim uslugama."

**Voiceover (EN):**
> "These are the six rights you have as a basic account holder. Remember: you're not just a user - you're an owner, and your rights are protected by law. Use them. Ask. Demand. Everyone deserves access to financial services."

**Sound Effect:** Empowering orchestral hit + applause

---

### 🎨 VISUAL STYLE GUIDE za Video #4:
- **Authority:** Koristi official-looking graphics (law book, badges, seals)
- **Empowerment:** Character treba izgledati confident, not intimidated
- **Legal context:** Reference real laws (Zakon o platnim uslugama)
- **Accessibility:** Jasne ikone i vizuelni hierarchy
- **Tone:** Serious ali approachable - "Ovo je ozbiljno, ali ne zastrašujuće"

---

---

## 🎥 VIDEO #5: HOW TO USE THE SIMULATOR (Simulator Page)

**Naslov:** "Kako koristiti simulator budžeta"

**Gdje se prikazuje:** Simulator Page (`/simulator`)

**Trajanje:** 90-120 sekundi

**Ton:** Interactive tutorial, hands-on guide

**Muzika:** Upbeat, modern tech tutorial muzika

---

### 📜 SCENARIO:

#### **SCENE 1: Intro - Zašto Simulator (0:00 - 0:12)**
**Vizuali:**
- Fade in: Animated calculator icon transformiše se u phone mockup
- Phone screen pokazuje simulator UI (animated)
- Text overlay: "Planiraj svoj budžet"
- Background: gradient sa animated numbers floating (currency symbols)

**Quick stats animation:**
- 3 animated stat cards pojavljuju se:
  1. "320€" (Income) → Question mark
  2. "??€" (Expenses) → Calculator
  3. "??€" (Leftover) → Target

**Voiceover (ME):**
> "Koliko će te zapravo koštati korištenje bankovnog računa? Simulator troškova ti daje tačan odgovor u realnom vremenu. Hajde da naučimo kako ga koristiti."

**Voiceover (EN):**
> "How much will using a bank account actually cost you? The cost simulator gives you an exact answer in real time. Let's learn how to use it."

---

#### **SCENE 2: Pregled UI (0:12 - 0:25)**
**Vizuali:**
- Full screen: Simulator UI mockup (animiran kao da je stvarna aplikacija)
- Highlighting različitih sekcija sa animated arrows:

1. **Top section:** Profile Card
   - Arrow points → "Tvoj odabrani profil"
   - Shows: Icon + Name + Income amount

2. **Middle section:** Sliders area
   - Arrow points → "Kontrole za upotrebe"
   - Shows: 5 sliders (labeled)

3. **Bottom section:** Results card
   - Arrow points → "Rezultati u real-time"
   - Shows: Total cost, percentage, breakdown

**Text overlay:** "Sve je interaktivno - promjene se vide odmah!"

**Voiceover (ME):**
> "Simulator ima tri dijela: gore vidiš svoj profil i prihod, u sredini podešavaš koliko često koristiš usluge, a dolje dobijaš trenutne rezultate. Sve radi u realnom vremenu."

**Voiceover (EN):**
> "The simulator has three parts: at the top you see your profile and income, in the middle you adjust how often you use services, and at the bottom you get instant results. Everything works in real time."

---

#### **SCENE 3: Kontrole - DEMO TUTORIAL (0:25 - 0:75)**

**Sub-scene A: Podizanje gotovine (0:25-0:35)**
**Vizuali:**
- Zoom in na prvi slider: "Podizanje gotovine (ATM)"
- Animated hand (cursor) pomjera slider:
  - Start: 0 puta → Cost: 0€
  - Move to: 3 puta → Cost: 1€ (animirano se računa: "1 besplatno + 2 × 0.50€ = 1€")
  - Move to: 5 puta → Cost: 2€
- Info bubble pojavljuje se: "Prvo podizanje besplatno!"
- Visual: ATM icon sa coin animation

**Voiceover (ME):**
> "Počnimo sa podizanjem gotovine. Pomjeri slider da odabereš koliko puta mjesečno podižeš novac sa bankomata. Prvo podizanje je besplatno, nakon toga je 50 centi po podizanju."

---

**Sub-scene B: Plaćanje karticom (0:35-0:45)**
**Vizuali:**
- Zoom in na drugi slider: "Plaćanje platnom karticom"
- Animated hand pomjera slider:
  - Start: 0 → Cost: 0€
  - Move to: 20 → Cost: 0€ (still)
  - Move to: 50 → Cost: 0€ (still)
- Large "BESPLATNO" badge animira sa confetti
- Visual: Credit card icon sa checkmark animation

**Voiceover (ME):**
> "Plaćanje karticom je potpuno besplatno - bez obzira koliko puta koristiš karticu. Ovo je najjeftiniji način plaćanja!"

---

**Sub-scene C: Online plaćanja (0:45-0:52)**
**Vizuali:**
- Zoom in na treći slider: "Online plaćanja"
- Animated hand pomjera slider:
  - Start: 0 → Cost: 0€
  - Move to: 15 → Cost: 0€
  - Move to: 30 → Cost: 0€
- Large "BESPLATNO" badge ponovno
- Visual: Phone icon sa banking app sa checkmark

**Voiceover (ME):**
> "Online banking je takođe besplatan. Možeš plaćati račune i transferisati novac koliko god puta želiš."

---

**Sub-scene D: SMS notifikacije (0:52-0:62)**
**Vizuali:**
- Zoom in na toggle switch: "SMS notifikacije"
- Animated hand klikne switch:
  - OFF → Cost: 0€
  - ON → Cost: 1€/mjesec
- Split comparison:
  - **SA SMS:** Phone pokazuje SMS "Transakcija: -50€" → Cost: 1€
  - **BEZ SMS:** Phone pokazuje app notification → Cost: 0€
- PRO TIP: "Koristi app umjesto SMS-a!"

**Voiceover (ME):**
> "SMS notifikacije koštaju oko jednog eura mjesečno. Savjet: koristi banking aplikaciju za notifikacije - besplatno je!"

---

**Sub-scene E: Hitni transferi (0:62-0:75)**
**Vizuali:**
- Zoom in na peti slider: "Hitni transferi"
- Animated hand pomjera slider:
  - 0 → Cost: 0€
  - 1 → Cost: 2€
  - 3 → Cost: 6€
- Warning box pojavljuje se:
  - "⚠️ Planiraj unaprijed!"
  - "Obični transfer: Besplatan, ali traje 1-2 dana"
  - "Hitni transfer: 2€, ali odmah"

**Voiceover (ME):**
> "Hitni transferi koštaju oko 2 eura po transferu. Obični transferi su besplatni, ali trebaju dan ili dva. Planiraj unaprijed i uštedi novac!"

---

#### **SCENE 4: Rezultati - Real-Time Demo (0:75 - 0:95)**
**Vizuali:**
- Split screen:
  - **Lijevo:** Sliders se animiraju (simulacija korisnika koji podešava):
    - ATM: 0 → 4
    - Kartica: 0 → 25
    - Online: 0 → 10
    - SMS: OFF → ON
    - Hitni: 0 → 1

  - **Desno:** Results card se ažurira live (animated numbers counting up):
    
**Initial state:**
```
Ukupni mjesečni troškovi: 0€
Procenat od prihoda: 0%
```

**After adjustments:**
```
ATM:          1.50€  (4 × 0.50€ - 1 free)
Kartica:      0€     (besplatno)
Online:       0€     (besplatno)
SMS:          1€
Hitni:        2€
─────────────────
UKUPNO:       4.50€

Od prihoda (320€): 1.4%
```

- Progress bar animacija: 0% → 1.4% (zelena, healthy)
- Breakdown pie chart animira sa sections

**Visual feedback:**
- Green checkmark: "Odličan budget! 💚"
- Emoji: 😊 (happy face)

**Voiceover (ME):**
> "Dok prilagođavaš sliders, rezultati se trenutno ažuriraju. Vidiš ukupne mjesečne troškove, koliki je to procenat od tvog prihoda, i detaljnu raščlambu po kategorijama. U ovom primjeru, sa 4 podizanja, SMS notifikacijama i jednim hitnim transferom, ukupni troškovi su 4 i po eura - samo 1.4% prihoda."

**Voiceover (EN):**
> "As you adjust the sliders, results update instantly. You see total monthly costs, what percentage that is of your income, and a detailed breakdown by category. In this example, with 4 withdrawals, SMS notifications, and one urgent transfer, total costs are 4.50 euros - just 1.4% of income."

---

#### **SCENE 5: Savjeti za Uštedu (0:95 - 0:110)**
**Vizuali:**
- 3 animated tip cards slide in sa savings icons:

**TIP 1:**
- Icon: ATM sa down arrow
- Title: "Smanji podizanja"
- Visual comparison:
  - 6 podizanja → 2.50€
  - 2 podizanja → 0.50€
  - Savings: 2€/mjesec = 24€/godina 💰

**TIP 2:**
- Icon: Credit card sa checkmark
- Title: "Koristi karticu"
- Visual: Hand sa karticom > Hand sa gotovinom
- Text: "Kartica = 0€, Gotovina = naknada"
- Emoji: 💳 > 💵

**TIP 3:**
- Icon: Phone sa app notification
- Title: "App > SMS"
- Visual comparison:
  - SMS: 1€/mjesec → 12€/godina
  - App: 0€/mjesec → 0€/godina
  - Savings: 12€/godina 💰

**Total savings animation:**
- All savings merge: 2€ + 1€ = 3€/mjesec
- Annual: 36€/godina
- Text: "Dovoljno za..." → Icons: 🍕 Pizza + ☕ Coffee + 🎬 Movie

**Voiceover (ME):**
> "Simulator ti takođe daje savjete za uštedu. Smanji broj podizanja, koristi karticu umjesto gotovine, i prebaci se sa SMS-a na aplikaciju. Ove male promjene mogu uštedjeti preko 30 eura godišnje!"

**Voiceover (EN):**
> "The simulator also gives you savings tips. Reduce the number of withdrawals, use card instead of cash, and switch from SMS to app. These small changes can save over 30 euros per year!"

---

#### **SCENE 6: Dodatne Funkcije (0:110 - 0:120)**
**Vizuali:**
- 3 animated action buttons pojavljuju se:

**Button 1: "Sačuvaj rezultate"**
- Icon: Download
- Animation: Results card transformiše se u PNG image file
- Text: "Čuvaj za kasnije"

**Button 2: "Štampaj plan"**
- Icon: Printer
- Animation: Document printing effect
- Text: "Printaj i nosi sa sobom"

**Button 3: "Podijeli"**
- Icon: Share2
- Animation: Share icon sa radiating lines
- Text: "Pomozi drugima"

**Voiceover (ME):**
> "Možeš sačuvati rezultate kao sliku, odštampati svoj plan, ili podijeliti sa prijateljima koji bi mogli da imaju koristi od ovog alata."

**Voiceover (EN):**
> "You can save results as an image, print your plan, or share with friends who might benefit from this tool."

---

#### **SCENE 7: CTA & Recap (0:120 - 0:135)**
**Vizuali:**
- Split screen sa before/after:

**PRIJE:**
- Character confused sa question marks
- Text: "Koliko me košta?" ❓
- Blurred budget papers

**POSLIJE:**
- Character happy sa thumbs up
- Text: "Tačno 4.50€!" ✅
- Clear budget plan

**Final frame:**
- Full screen: Simulator mockup sa glow
- Text: "Probaj sada - besplatno je!"
- CTA button: "Kreiraj svoj budžet →"
- Sparkles animation

**Voiceover (ME):**
> "I to je sve! Sada znaš kako koristiti simulator da planiraš svoj mjesečni budžet. Probaj različite scenarije, vidi koliko možeš uštedjeti, i preuzmi kontrolu nad svojim finansijama. Započni sada!"

**Voiceover (EN):**
> "And that's it! Now you know how to use the simulator to plan your monthly budget. Try different scenarios, see how much you can save, and take control of your finances. Start now!"

**Sound Effect:** Success chime + positive outro music

---

### 🎨 VISUAL STYLE GUIDE za Video #5:
- **Interactive feel:** Prikaži animated cursor/hand interactions kao da je korisnik
- **Real-time updates:** Emphasis na brzinu - numbers update instantly
- **Gamification:** Koristi progress bars, pie charts, savings animations
- **Practical:** Real numbers (320€, 4.50€) - ne generic placeholders
- **Encouraging:** Highlight savings opportunities sa positive reinforcement

---

---

## 📊 DODATNE INFORMACIJE ZA GEMINI STORYBOOK

### **TECHNICAL SPECS za sve videe:**
- **Resolution:** 1920×1080 (Full HD) ili 1280×720 (HD) minimum
- **Aspect Ratio:** 16:9 (horizontal - desktop friendly)
- **Frame Rate:** 30fps minimum, 60fps idealno za smooth animations
- **Format:** MP4 (H.264 codec) za compatibility
- **Duration:** Kako je navedeno u svakom videu
- **Audio:** Stereo, 44.1kHz, AAC codec
- **Subtitles:** Embedded SRT za oba jezika (ME i EN)

### **ACCESSIBILITY REQUIREMENTS:**
- **Closed Captions:** Obavezno za voiceover text
- **Visual indicators:** Ne oslanjaj se samo na zvuk (visual cues takođe)
- **High Contrast:** Text overlays sa dovoljnim kontrastom (min 4.5:1 ratio)
- **Readable text:** Minimum 24px za on-screen text
- **Animations:** Ne prebrzo - daj vremena da korisnik apsorbu informacije

### **BRAND CONSISTENCY:**
- **Logo:** Koristi FinSim logo (glassmorphism stil)
- **Color Palette:**
  - Primary Blue: `#2563EB`
  - Secondary Purple: `#A855F7`
  - Accent Green: `#22C55E`
  - Danger Red: `#EF4444`
  - Warning Orange: `#F59E0B`
- **Typography:** Clean sans-serif (Poppins, Inter, Montserrat)
- **Icons:** Lucide icons stil (consistent sa aplikacijom)

### **TONE & MESSAGING:**
- **Empathetic:** Razumij financial struggles korisnika
- **Non-judgmental:** Svaki profil je validan i važan
- **Empowering:** "Ti možeš" ne "Ti moraš"
- **Educational:** Objašnjavanje, ne patronizing
- **Inclusive:** Language za sve nivoe finansijske pismenosti
- **Positive:** Focus na solutions, ne samo problems

### **VOICEOVER SPECS:**
- **Jezik:** Crnogorski (ME) + Engleski (EN) - 2 verzije ili multilang audio tracks
- **Glas:** Prijateljski, warm, ne preformalan - think "helpful friend"
- **Speed:** Moderate pace - ne prebrzo (korisnik treba da razumije)
- **Clarity:** Jasna dikcija, no mumbling
- **Gender:** Gender-neutral tone ako moguće, ili mix male/female across videos

### **MUSIK & SOUND:**
- **Background Music:**
  - Volume: Low (ne compete sa voiceover)
  - Style: Upbeat ali ne intrusive
  - Licensing: Royalty-free ili licencirano
- **Sound Effects:**
  - Minimal ali impactful
  - Examples: Click, chime, whoosh transitions, success tones
  - Ne overdo - quality over quantity

---

## 🎯 GEMINI STORYBOOK PROMPT TEMPLATE

Kada šalješ Gemini Storybook-u, možeš koristiti ovaj template za svaki video:

```
VIDEO: [Naziv videa]
DURATION: [XX-YY sekundi]
TONE: [Ton videa]
LANGUAGE: Bilingual (Montenegrin & English)

SCENES:
[Kopiraj scene breakdown iz odgovarajućeg video scenarija gore]

VISUAL STYLE:
- Color palette: [boje]
- Animation style: [stil]
- Typography: [fontovi]
- Icons: Lucide-style line icons
- Branding: FinSim glassmorphism theme

VOICEOVER SCRIPT:
[Kopiraj voiceover text iz scenarija]

TECHNICAL SPECS:
- Resolution: 1920×1080
- Frame Rate: 30fps
- Format: MP4 (H.264)
- Subtitles: ME + EN

ADDITIONAL NOTES:
[Bilo kakvi specifični zahtjevi za taj video]
```

---

## 🎬 PRIORITET REDOSLIJED za Kreiranje Videa:

Ako ne možeš kreirati sve odjednom, preporučeni redoslijed:

1. **VIDEO #1 (Landing Page)** - Najvažniji za first impression
2. **VIDEO #2 (Steps Page)** - Core educational content
3. **VIDEO #5 (Simulator Page)** - Interactive feature showcase
4. **VIDEO #3 (Profile Page)** - User personalization
5. **VIDEO #4 (Rights Page)** - Empowerment content

---

## 📝 FINALNE NAPOMENE

### **Za Gemini Storybook:**
- **Iterativno:** Možeš revidirati scenarije ako nešto ne radi vizuelno
- **Feedback loop:** Provjer sa korisnicima da li razumiju content
- **A/B testing:** Probaj različite voiceover stilove ako treba
- **Localization:** Obavezno testiraj oba jezika

### **Za Implementaciju u FinSim:**
- Video fajlovi će se smjestiti u `/public/videos/` folder
- VideoPlayer komponenta će loadati sa: `videoUrl="/videos/landing-intro.mp4"`
- Fallback: Ako video ne učita, pokazati placeholder sa "Video će biti dostupan uskoro"
- Optimization: Razmisli o lazy loading za video fajlove

### **Za Buduće Update:**
- Dodaj video thumbnails (poster images) za brže učitavanje
- Razmisli o alternativnim formatima (WebM, OGV) za compatibility
- Možda dodaj transcripts kao PDF download opciju
- Implementiraj video analytics da vidiš koliko ljudi gleda

---

## 🚀 ZAKLJUČAK

Ova aplikacija je **kompletno edukativno iskustvo** sa:
- 5 glavnih stranica sa različitim svrhama
- Protected routes sistem
- Accessibility features (TTS, ChatBot, Voice input)
- Premium dizajn sa glassmorphism
- Dvojezičnost (ME/EN)
- 5 detaljnih video tutorial-a

**Misija aplikacije:** Demokratizovati pristup finansijskim uslugama za sve građane Crne Gore, posebno marginalizovane grupe, kroz educaciju, empowerment i praktične alate.

---

**Kraj dokumenta. Sve potrebne informacije za Gemini Storybook su ovdje! 🎥✨**
