# Design Guidelines: CIK BiH - Sistem Autentifikacije Glasača

## Design Approach
This is a government civic application with strict branding and functional requirements. The design follows official BiH Central Election Commission (CIK) visual identity with a focus on clarity, accessibility, and trust.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- BiH Blue (Primary): #003893 - Header backgrounds, primary buttons, brand elements
- BiH Yellow (Secondary): #FECB00 - Warning states, accent elements
- Background: Slate-50 - Main application background
- Text: Slate-900 - Primary text color

**Status Colors:**
- Success: Green-500 - Successful verification (✓)
- Error: Red-500 - Failed verification (✗)
- Warning: Yellow-500 - Already voted warnings (⚠️)
- Neutral: Slate-400 - Inactive/waiting states (⭕)

**Dark Mode:** Not required for this government application.

### B. Typography

**Font Family:**
- Use system fonts for maximum readability on tablets
- Minimum font size: 16px for body text (accessibility & tablet readability)
- Header text: Bold, larger sizing for hierarchy
- All text content in Bosnian language

**Text Hierarchy:**
- Main title: Large, bold
- Section headers: Medium-large, semibold
- Body text: 16px minimum, regular weight
- Status messages: Medium, bold for emphasis

### C. Layout System

**Tablet-Specific Layout:**
- Target resolution: 768px - 1024px
- Split screen design: 50/50 vertical division
- Touch-friendly spacing: Minimum 44px x 44px for all interactive elements
- Generous padding between sections for touch accuracy

**Tailwind Spacing:**
- Primary spacing units: 4, 6, 8, 12, 16 (p-4, p-6, p-8, m-12, p-16)
- Section padding: py-8 to py-12
- Component gaps: gap-4 to gap-6
- Touch target margins: m-4 minimum around buttons

### D. Component Library

**Header Component:**
- Full-width, BiH blue (#003893) background
- Three-column layout: Coat of arms (left) | Title (center) | CIK logo (right)
- Logo images: Bosnia and Herzegovina coat of arms from Wikimedia Commons
- Title: "Centralna izborna komisija BiH - Sistem autentifikacije"
- Fixed height, prominent positioning

**Split Screen Layout:**

*Left Side - Authentication Form (Card):*
- Card component with white background
- Section title: "IDENTIFIKACIJA GLASAČA"
- ID card icon with input field for card number
- "Skeniraj ličnu kartu" button (opens Dialog/Modal)
- Fingerprint icon with status indicator
- "Skeniraj otisak prsta" button (3-second animated scan)
- Primary action button: "PROVJERI IDENTITET" (BiH blue)

*Right Side - Status Panel (Card):*
- Card component with white background
- Section title: "STATUS AUTENTIFIKACIJE"
- Dynamic status display: "Čeka se unos" | "Validacija u toku..." | Success/Error messages
- Voter information display: Name, JMBG, Address, Municipality
- Animated loading indicator (Progress component) during validation
- Status badges with appropriate colors

**Interactive Components:**
- Buttons: Default variant with BiH blue, minimum 44px height
- Modal/Dialog: List selector for mock voters (10-15 entries)
- Toast notifications: Success/error/warning messages in Bosnian
- Badges: Status indicators (green checkmark, red X, yellow warning)
- Progress: Animated loading during fingerprint scan (3 seconds) and validation (2 seconds)
- Alerts: Full-width status messages with icons

**Bottom Controls:**
- Demo button: Bottom right corner, "Demo režim" - auto-fills form
- Reset button: "Očisti podatke" - clears all data
- Attempt counter: Display number of authentication attempts

### E. State Management & Animations

**Application States:**
1. Initial State: Waiting for input - neutral indicators
2. ID Card Scanned: Display selected voter in modal, auto-populate field
3. Fingerprint Scanning: 3-second progress animation, 90% success rate
4. Validation: 2-second loading animation with "Validacija u toku..."
5. Success: Green checkmark, "✓ Glasač verificiran! Može pristupiti glasanju." + Continue button
6. Already Voted: Yellow warning, "⚠️ Ovaj glasač je već glasao danas."
7. Failed: Red error, "✗ Podaci se ne poklapaju. Pokušajte ponovo."

**Animation Guidelines:**
- Smooth transitions: 200-300ms for state changes
- Progress animations: Linear for scanning/validation
- Toast notifications: Slide in from top, 3-4 second display
- Status changes: Fade transitions between states
- NO distracting animations - keep professional and focused

### F. Responsive Behavior

**Tablet Optimization:**
- Lock orientation consideration for 768px-1024px range
- 50/50 split maintained on landscape tablets
- Stack vertically if portrait mode (form on top, status below)
- All touch targets minimum 44px x 44px
- Adequate spacing for finger taps without mis-clicks

## Images

**Logo Images:**
- Bosnia and Herzegovina Coat of Arms (Left Header): 
  - Source: `https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Coat_of_arms_of_Bosnia_and_Herzegovina.svg/500px-Coat_of_arms_of_Bosnia_and_Herzegovina.svg.png`
  - Display size: ~80-100px height, proportional width
  
- CIK BiH Logo (Right Header):
  - Source: `https://www.izbori.ba/themes/izboriBA/images/CIK-logo-BiH-hr.gif`
  - Display size: ~80-100px height, proportional width

**Icon Images:**
- ID Card icon: Use Lucide/Heroicons card icon
- Fingerprint icon: Use Lucide/Heroicons fingerprint icon
- Status icons: Checkmark (✓), X mark (✗), Warning (⚠️), Circle (⭕)

**No hero image** - This is a functional application, not a marketing page.

## Bosnian Language Text

**Key Interface Text:**
- "Centralna izborna komisija BiH"
- "Sistem za autentifikaciju glasača"
- "Identifikacija glasača"
- "Broj lične karte"
- "Skeniraj ličnu kartu"
- "Skeniraj otisak prsta"
- "Status otiska: Nije skenirano"
- "Provjeri identitet"
- "Status autentifikacije"
- "Čeka se unos"
- "Validacija u toku..."
- "Glasač verificiran! Može pristupiti glasanju."
- "Ovaj glasač je već glasao danas."
- "Podaci se ne poklapaju. Pokušajte ponovo."
- "Nastavi na glasanje"
- "Pokušaj ponovo"
- "Očisti podatke"
- "Demo režim"

## Professional Presentation

- Government-grade professionalism and trust
- Clear visual hierarchy emphasizing critical information
- High contrast for outdoor/bright tablet usage scenarios
- Minimal distractions - focus on authentication workflow
- Consistent BiH national colors throughout
- Touch-optimized for poll worker efficiency
- Clear success/error states for quick decision making