# CIK BiH - Sistem Autentifikacije Glasača

## Pregled
Frontend prototip sistema za autentifikaciju glasača Centralne izborne komisije Bosne i Hercegovine (CIK BiH). Aplikacija je optimizovana za tablet uređaje (768px - 1024px) i omogućava simulaciju procesa 2FA autentifikacije glasača sa touch-friendly interfejsom. **Napomena**: Ova aplikacija vrši SAMO autentifikaciju - glasanje se ne odvija kroz ovu aplikaciju.

## Tehnologije
- **Frontend Framework**: React 18 + Vite
- **UI Komponente**: shadcn/ui
- **Styling**: Tailwind CSS
- **Routing**: Wouter
- **State Management**: React hooks
- **Icons**: Lucide React
- **TypeScript**: Za type safety

## Funkcionalnosti

### Trenutne Funkcionalnosti (MVP)
1. **Header**
   - Naslov i podnaslov na bosanskom jeziku (centrirano)
   - Logo CIK BiH (desno)
   - Plava pozadina (#003893 - službena BiH plava)

2. **Autentifikacija Glasača**
   - Unos broja lične karte (manuelno)
   - Simulacija skeniranja lične karte (2-sekundna animacija, automatski učitava random glasača)
   - Status indikator za ličnu kartu ("Nije skenirano" → "Skeniranje u toku..." → "Lična karta učitana")
   - Simulacija skeniranja otiska prsta (3-sekundna animacija, 90% uspjeha)
   - Status indikator za otisak prsta
   - Provjera identiteta sa validacijom

3. **Status Panel**
   - Naslov "STATUS AUTENTIFIKACIJE"
   - Real-time prikaz statusa autentifikacije
   - **Fotografija glasača** (128x128px, rounded, plavi border) kada se učita lična karta
   - Dinamički prikaz podataka glasača:
     - Ime i prezime
     - JMBG
     - Datum rođenja
     - Pol (Muški/Ženski)
     - Adresa
     - Općina
   - Animirani loading indikatori
   - Status badges sa bojama (uspjeh - zelena, greška - crvena, upozorenje - žuta)
   - Obojene pozadine panela (zelena za uspjeh, crvena za grešku/već glasao)

4. **Završetak Autentifikacije**
   - Poruka "Autentifikacija uspješna! Glasač je verificiran."
   - Automatski reset nakon 30 sekundi
   - **Napomena**: Glasanje se NE odvija kroz ovu aplikaciju - samo autentifikacija

5. **Kontrole i Funkcije**
   - Demo uspješno - automatsko popunjavanje forme sa glasačem koji nije glasao
   - Demo neuspješno - automatsko popunjavanje forme sa glasačem koji je već glasao
   - Reset dugme - čišćenje svih podataka uključujući brojač pokušaja
   - Brojač pokušaja autentifikacije
   - Toast notifikacije za sve akcije

6. **Mock Data**
   - 12 test glasača sa različitim statusima
   - Realistični podaci (imena, JMBG, adrese, općine)
   - Status glasanja (glasao/nije glasao)
   - 4 mock kandidata za glasanje

## Dizajn

### Boje (BiH Tema)
- **Primary (BiH Plava)**: #003893 (HSL: 217 100% 29%)
- **Secondary (BiH Žuta)**: #FECB00 (HSL: 48 100% 50%)
- **Success (Zelena)**: Green-500
- **Warning (Žuta)**: Yellow-500
- **Error (Crvena)**: Red-500

### Tablet Optimizacija
- Target rezolucija: 768px - 1024px
- Split screen layout (50/50)
- Touch-friendly elementi (min 44px x 44px)
- Veliki fontovi za čitljivost (16px minimum)
- Responsive dizajn za portret i landscape orijentaciju

### Animacije
- Smooth transitions (200-300ms)
- Fade-in efekti za alerts
- Progress animacije za skeniranje
- Pulse glow efekti za indikatore
- Toast slide-in notifikacije

## Struktura Projekta

```
client/src/
├── components/
│   ├── Header.tsx                 # Header sa grbovima i naslovom
│   ├── AuthenticationForm.tsx     # Forma za autentifikaciju
│   ├── StatusPanel.tsx            # Panel sa statusom i podacima
│   └── MockUserSelector.tsx       # Modal za izbor glasača
├── pages/
│   ├── Home.tsx                   # Glavni ekran aplikacije
│   └── not-found.tsx              # 404 stranica
├── lib/
│   └── queryClient.ts             # TanStack Query konfiguracija
├── App.tsx                        # Root komponenta
└── index.css                      # Globalni stilovi i BiH tema

shared/
└── schema.ts                      # Mock data i TypeScript tipovi
```

## Korisničke Priče

### Proces Autentifikacije i Glasanja
1. Glasač pristupa sistemu
2. Administrator skenira ličnu kartu glasača
   - 2-sekundna animacija skeniranja
   - Sistem automatski učitava podatke sa skenirane lične karte
3. Sistem prikazuje podatke glasača (ime, JMBG, adresa, općina)
4. Administrator skenira otisak prsta glasača
   - 3-sekundna animacija, 90% uspješnost
5. Sistem vrši validaciju identiteta (2 sekunde)
6. Rezultati:
   - **Uspjeh**: Glasač verificiran - prikazuje se dugme "Nastavi na glasanje"
   - **Već glasao**: Upozorenje - glasač je već glasao danas
   - **Greška**: Neuspješna validacija - pokušaj ponovo
7. Glasač klikom na "Nastavi na glasanje" otvara glasački modal
8. Glasač bira kandidata klikom na karticu
9. Glasač potvrđuje svoj glas
10. Sistem prikazuje potvrdu uspješnog glasanja
11. Automatski reset i priprema za sljedećeg glasača

## Development

### Pokretanje Aplikacije
Aplikacija se automatski pokreće sa workflow "Start application"
```bash
npm run dev
```

Server se pokreće na: http://localhost:5000

### Mock Data
12 test korisnika u `shared/schema.ts`:
- Marko Marković (ID: 123456789, JMBG: 1234567890123, nije glasao)
- Amela Hodžić (ID: 987654321, JMBG: 9876543210123, glasao)
- Petar Petrović (ID: 555666777, JMBG: 5556667770123, nije glasao)
- Milan Vukić (ID: 222333444, JMBG: 2223334440123, nije glasao)
- ... i još 8 korisnika

**Napomena**: Sistem pretražuje glasače po broju lične karte (brojLicneKarte), ne po JMBG-u.

### Testiranje
- Demo režim: Automatski popunjava formu random glasačem
- Reset dugme: Čisti sve podatke
- Brojač pokušaja: Prati broj autentifikacija

## Budući Razvoj

### Planirane Funkcionalnosti
1. QR kod čitač za brže skeniranje
2. Admin panel za pregled statistike
3. Izvještaji i log sistem
4. Offline mod sa sinhronizacijom
5. Multi-jezik podrška (srpski, hrvatski, engleski)
6. Backend integracija sa pravom bazom podataka
7. Biometrijska autentifikacija
8. Real-time notifikacije za administratore

## Dizajn Smjernice

Detaljna dizajn dokumentacija nalazi se u `design_guidelines.md`:
- Vladina aplikacija sa strogim brendiranjem
- Fokus na jasnoću, pristupačnost i pouzdanost
- BiH plava i žuta kao primarne boje
- Touch-optimizovan interfejs
- Profesionalane animacije
- Konzistentni razmaci i tipografija

## Slike

### Grb i Logo
- **Grb BiH**: Wikimedia Commons (SVG)
- **CIK Logo**: Službeni logo sa izbori.ba

Sve slike su optimizovane za web i skaliraju se bez gubitka kvalitete.

## Napomene

- Ovo je **frontend prototip** - nema backend i bazu podataka
- Koristi se **in-memory** state management
- **Mock podaci** za simulaciju
- Dizajniran isključivo za **tablet uređaje**
- Svi tekstovi na **bosanskom jeziku**

## Kontakt i Podrška

Za pitanja i podršku kontaktirajte:
- Centralna izborna komisija BiH
- Web: https://www.izbori.ba/
- Email: info@izbori.ba
