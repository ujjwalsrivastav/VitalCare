# Problem Statement Alignment — Urban Air Quality Assistant

## 1. Problem Definition
Urban families and communities increasingly face severe winter smog episodes driven by atmospheric thermal inversions, vehicle exhaust, domestic heating, and industrial emissions. Navigating daily life during these periods is hazardous—especially for vulnerable family members like children and the elderly. Citizens frequently lack actionable, localized routines, practical low-cost indoor air protection hacks, and clear feedback on how their personal choices reduce community emissions.

---

## 2. Requirement-to-Feature Mapping Matrix

| Requirement | Implementation in Aura Air | Source Code Location |
| :--- | :--- | :--- |
| **Winter Smog & Urban Air Pollution Navigation** | Real-time winter smog radar with AQI, $PM_{2.5}$, $PM_{10}$, $NO_2$, and thermal inversion risk detection. | [src/lib/services/air.service.ts](file:///src/lib/services/air.service.ts)<br>[UrbanAirDashboard.tsx](file:///src/components/UrbanAirDashboard.tsx) |
| **Low-Emission Daily Routines** | Gemini AI synthesizes personalized 24-hour schedules tailored to lifestyle profiles (Family with kids, Commuter, WFH) with safe travel modes and ventilation windows. | [src/app/api/air/routine/route.ts](file:///src/app/api/air/routine/route.ts)<br>[UrbanAirDashboard.tsx](file:///src/components/UrbanAirDashboard.tsx) |
| **Indoor Air Quality (IAQ) Hacks** | Room-by-room DIY guidance: Corsi-Rosenthal / Box-fan MERV-13 filters, wet-mopping vs dry vacuuming, kitchen back-burner extraction, and thermal window seals. | [src/app/api/air/iaq-hacks/route.ts](file:///src/app/api/air/iaq-hacks/route.ts) |
| **Sustainable Alternatives & Direct Impact** | Direct quantitative impact engine computing immediate $CO_2$ (kg), $PM_{2.5}$ (g), and financial savings with scientific explanations. | [src/app/api/air/alternatives/route.ts](file:///src/app/api/air/alternatives/route.ts) |
| **Community & Family Protection** | Hyperlocal smog watch board for neighborhood warnings, vulnerable family tracking, and clean transit pledges. | [UrbanAirDashboard.tsx](file:///src/components/UrbanAirDashboard.tsx) |
| **GenAI Conversational Companion** | Aura Smog Copilot: Context-aware conversational AI providing immediate safety checklists for severe smog emergencies. | [src/app/api/air/copilot/route.ts](file:///src/app/api/air/copilot/route.ts) |


---

## 2. Feature-to-Requirement Mapping Matrix

| Problem Statement Requirement | VitalCare AI Implementation | Source Location |
| :--- | :--- | :--- |
| **Shared Ecosystem** | Multi-role Care Circle connecting Elder, Primary Caregiver, Family Guardians, and Clinician. | [src/lib/types/index.ts](file:///c:/Catalyst%20Promptwar/src/lib/types/index.ts) |
| **Passcode-Based Access** | 10-round salted bcrypt hashed PINs for Elder (`1122`), Caregiver (`4321`), and Family (`5678`) with sliding-window rate limiting. | [src/lib/services/auth.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/auth.service.ts)<br>[PasscodeModal.tsx](file:///c:/Catalyst%20Promptwar/src/components/PasscodeModal.tsx) |
| **Manage Medication Schedules** | View, add, edit, and delete medications with form, dosage, frequency, food requirements, multiple 24h times, and refill tracking. | [src/lib/services/medication.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/medication.service.ts)<br>[MedicationModal.tsx](file:///c:/Catalyst%20Promptwar/src/components/MedicationModal.tsx) |
| **Track Adherence** | 1-Tap "I Took This Medicine", "Skip with Reason", "Remind in 15m". Live compliance gauges, 7-day adherence trends, and streak tracking. | [src/lib/services/adherence.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/adherence.service.ts) |
| **Doctor Appointments** | Track upcoming visits, specialty, clinic location, contact phone, and assigned family escorts (e.g., *"Sarah Vance driving"*). | [src/lib/services/appointment.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/appointment.service.ts)<br>[AppointmentsModal.tsx](file:///c:/Catalyst%20Promptwar/src/components/AppointmentsModal.tsx) |
| **Proactive Missed Dose Reminders** | Overdue doses ($> 30$ mins) automatically trigger urgent escalation emails to all family guardians with quick-dial phone links. | [src/lib/services/email.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/email.service.ts) |
| **Proactive Upcoming Dose Reminders** | Proactively sends email reminders 15–30 minutes before scheduled doses with pill appearance guides. | [src/lib/services/email.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/email.service.ts) |
| **Proactive Appointment Reminders** | Automatically dispatches 24-hour and 2-hour pre-visit alerts with clinic directions and escort checklist. | [src/lib/services/email.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/email.service.ts) |
| **Go Beyond Basic Reminders (Innovations)** | 1. Multimodal Prescription Scanner (Gemini 3.5 Flash)<br>2. Drug-Drug & Food Safety Center (Gemini 3.5 Flash)<br>3. "Amity" Voice Health Companion (Gemini 3.5 Flash + Web Speech API)<br>4. AI Doctor Visit Consultation Prep (Gemini 3.5 Flash)<br>5. WCAG 2.1 AAA Accessibility Kiosk Mode<br>6. Immutable Security Audit Trail | [src/lib/services/gemini.service.ts](file:///c:/Catalyst%20Promptwar/src/lib/services/gemini.service.ts)<br>[ElderMode.tsx](file:///c:/Catalyst%20Promptwar/src/components/ElderMode.tsx) |
| **Centering the Elder** | Senior Kiosk View puts the elderly individual in full control of their daily routine with large buttons, high-contrast themes, voice readout, and emergency SOS. | [ElderMode.tsx](file:///c:/Catalyst%20Promptwar/src/components/ElderMode.tsx) |
