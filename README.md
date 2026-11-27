# Aura Air — Urban Air Quality & Winter Smog Assistant

A GenAI-powered platform designed for families and urban communities navigating severe winter smog, thermal inversions, and hazardous air pollution. Powered by Google Gemini AI, the platform provides real-time AQI tracking, personalized low-emission daily routines, indoor air quality (IAQ) hacks, sustainable lifestyle alternatives, and transparent quantification of direct carbon and particulate matter reductions.

---

## 🌟 Key Features

### 1. 🌬️ Real-Time Winter Smog Radar & Inversion Detection
- Live Air Quality Index (AQI), $PM_{2.5}$, $PM_{10}$, $NO_2$, and temperature/humidity diagnostics for major urban basins (*Delhi-NCR, Milan, Beijing, Los Angeles, London*).
- Thermal inversion detection flags ground-layer particulate traps and alerts families when outdoor physical exertion is dangerous.

### 2. 🧭 GenAI-Powered Low-Emission Daily Routine Planner
- Gemini AI crafts time-slotted 24-hour schedules tailored to household lifestyles (*Family with Children, Daily Commuters, Work-From-Home, Senior Households*).
- Suggests safe ventilation windows when solar mixing disperses ground smog.
- Recommends low-emission transit alternatives (electric metro, coordinated carpooling) and estimates the exact emissions avoided (grams $CO_2$ and $PM_{2.5}$).

### 3. 🏡 Indoor Air Quality (IAQ) Hacks & DIY Purifier Advisor
- Actionable, budget-conscious household modifications:
  - **DIY Box-Fan MERV-13 Smog Interceptors** delivering high CADR performance at a fraction of commercial filter costs.
  - **Microfiber wet-cleaning** protocols to prevent re-suspension of toxic settled heavy metals without dry brooming.
  - **Thermal window weatherstripping** and micro-purge ventilation scheduling.
  - **Simmer & back-burner kitchen extraction** strategies to eliminate indoor cooking particle spikes.

### 4. 🌿 Sustainable Alternatives & Quantitative Impact Engine
- Interactive lifestyle calculator comparing traditional high-emission choices (solo cold-start driving, unvented space heaters, high-heat oil frying, open garden waste burning) with sustainable alternatives.
- Real-time quantitative impact gauges displaying cumulative daily $CO_2$ saved (kg), $PM_{2.5}$ eliminated (g), and financial savings ($).

### 5. 👥 Community & Family Smog Watch
- Hyperlocal neighborhood safety board for decentralized smog reports, school recess advisories, and clean transit pledges.

### 6. ✨ Aura Smog Copilot
- Conversational GenAI assistant delivering authoritative, empathetic advice for safeguarding vulnerable family members (infants, asthmatics, seniors) during peak smog alerts.

---

## 🚀 Getting Started

### 1. Clone & Install
```sh
git clone https://github.com/ujjwalsrivastav/VitalCare.git
cd VitalCare
npm install
```

### 2. Configure Environment
Create `.env.local` in the project root:
```env
# Google Gemini AI API Key
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash
```

### 3. Run Development Server
```sh
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view Aura Air.

---

## 🧪 Verification & Testing

```sh
# Run TypeScript compilation check
npx tsc --noEmit

# Run Next.js production build
npm run build

# Run unit tests
npm test
```

---

## 📂 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── air/               # Dedicated Urban Air & Gemini API endpoints
│   │   │       ├── route.ts       # Live AQI & telemetry
│   │   │       ├── routine/       # Gemini 24h routine generator
│   │   │       ├── iaq-hacks/     # Indoor air quality interventions
│   │   │       ├── alternatives/  # Sustainable impact calculator
│   │   │       └── copilot/       # Conversational smog advisor
│   │   ├── layout.tsx             # Root layout with responsive design
│   │   └── page.tsx               # Main Urban Air Quality Command Center
│   ├── components/
│   │   ├── AuraNavbar.tsx         # Navigation, city switcher & live AQI pill
│   │   ├── UrbanAirDashboard.tsx  # Multi-tab air radar, hacks, & impact dashboard
│   │   └── AuraCopilotModal.tsx   # Interactive AI Copilot drawer
│   └── lib/
│       ├── services/
│       │   └── air.service.ts     # UrbanAirService with in-memory SHA-256 LRU cache
│       └── types/
│           └── index.ts           # End-to-end TypeScript interfaces
├── ACCESSIBILITY.md               # WCAG 2.1 AAA compliance guide
├── ARCHITECTURE.md                # System flow diagrams & technical specs
├── CODE_QUALITY.md                # Engineering standards & defensive AI practices
├── EFFICIENCY.md                  # Latency benchmarks & caching strategies
└── PROBLEM_ALIGNMENT.md           # Requirements-to-feature matrix
```

---

## 🛡️ License & Acknowledgments
Built with ❤️ for urban communities and families navigating severe winter smog. Powered by Google Gemini AI.
