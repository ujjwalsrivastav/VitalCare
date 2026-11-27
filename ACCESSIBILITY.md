# Accessibility & Inclusive Design — Aura Air (Urban Air Quality Assistant)

Aura Air was engineered from the ground up to achieve **WCAG 2.1 AAA** compliance. Air pollution and winter smog disproportionately affect vulnerable groups—including children, asthmatics, individuals with Chronic Obstructive Pulmonary Disease (COPD), and seniors. The user interface ensures that real-time environmental alerts, safety instructions, and indoor air hacks are immediately discernible and accessible to everyone.

---

## 1. Perceivable

### 1.1 Contrast Ratios (WCAG AAA — SC 1.4.6)
* **High-Contrast Smog Palettes**: Critical alerts (Hazardous Smog, Active Thermal Inversion, Indoor PM2.5 Spikes) exceed a **7:1** contrast ratio against backgrounds.
* **Color Independence**: Smog severity is never conveyed solely through color. Every AQI and pollutant reading is accompanied by clear text indicators (*"Good"*, *"Unhealthy"*, *"Severe Winter Smog"*) and unambiguous iconography (wind, thermal warning, shield).

### 1.2 Fluid Typography & Scalable Design (SC 1.4.4)
* Supports browser font scaling up to **200%** without text clipping, overlap, or horizontal scroll degradation.
* High legibility typography using system font stacks (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`) optimized for quick scanning during emergency smog conditions.

---

## 2. Operable

### 2.1 Large Touch Targets (SC 2.5.5)
* All primary interactive controls (city switchers, routine tabs, sustainable alternative commit buttons, copilot triggers) enforce a minimum touch target of **$48 \times 48$px** (and up to **$56 \times 280$px** for primary calls to action).
* Prevents accidental inputs for users with tremors, cold stiffness, or visual impairments.

### 2.2 Comprehensive Keyboard Navigation (SC 2.1.1 & SC 2.4.7)
* Full keyboard tab index traversal across all dashboards, room filters, alternative toggles, and modal dialogs.
* High-visibility focus indicators with `ring-2 ring-teal-500 ring-offset-2` to ensure the current focus position is always obvious.
* Modal dialogs trap focus while active and restore focus to trigger buttons upon dismissal (`Escape` key supported).

---

## 3. Understandable

### 3.1 Plain Language Scientific Explanations
* Complex atmospheric chemistry terms (thermal inversion, diurnal solar mixing, PM2.5 deposition, secondary organic aerosols) are explained in plain, actionable language suitable for families and students.
* Indoor air quality hacks are broken down into numbered, step-by-step DIY assembly instructions with explicit safety warnings.

---

## 4. Robust

### 4.1 Assistive Technology & Screen Readers (ARIA)
* All dynamic status indicators utilize `role="status"` and `aria-live="polite"` for non-disruptive background AQI updates.
* Severe inversion alerts utilize `role="alert"` and `aria-live="assertive"` so screen reader users are promptly notified of immediate respiratory hazards.
* Semantic HTML5 landmark structure (`<header>`, `<main>`, `<section>`, `<footer>`) ensures seamless navigation with NVDA, JAWS, and VoiceOver.
