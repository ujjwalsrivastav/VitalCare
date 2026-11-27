# Code Quality & Engineering Standards — Aura Air

Aura Air adheres to industry engineering practices to ensure reliability, maintainability, type safety, and defensive resilience.

---

## 1. TypeScript & Type Safety
* **Strict Type Checking**: Enforced with `noImplicitAny: true`, `strictNullChecks: true`, and complete type interfaces across all domain entities ([src/lib/types/index.ts](file:///src/lib/types/index.ts)).
* **Single Source of Truth**: Data models for Air Quality Readings, Routine Time Blocks, Indoor Air Hacks, and Sustainable Alternatives are centralized and typed end-to-end between client and server.
* **Zero Compilation Warnings**: All builds pass cleanly through `npx tsc --noEmit`.

---

## 2. Defensive AI Engineering
* **Prompt Injection Mitigation**: All user inputs submitted to the Aura Copilot or Routine Planner are sanitized via character-sequence filters removing control codes (`\x00-\x1f\x7f`) and enforcing strict length limits.
* **Deterministic Fallbacks**: Every AI call to Google Gemini has a fallback that ensures the user always receives scientifically valid smog advice and safety checklists even during network dropouts or API rate limiting.
* **Strict JSON Parsing**: AI outputs are parsed defensively, stripping extraneous code fences (` ```json `) and validating object schemas before consumption by the UI.

---

## 3. Component Architecture & Separation of Concerns
* **Modular UI Components**:
  - `AuraNavbar.tsx`: Presentation and navigation state.
  - `UrbanAirDashboard.tsx`: State management for city selection, tabs, routines, and impact counters.
  - `AuraCopilotModal.tsx`: Isolated conversational dialog.
* **Service Decoupling**: Atmospheric modeling, prompt generation, and caching are isolated inside `UrbanAirService` in [src/lib/services/air.service.ts](file:///src/lib/services/air.service.ts), decoupling business logic from Next.js route handlers.

---

## 4. Linting & Formatting
* Oxlint and TypeScript configurations guarantee clean code structure, consistent naming conventions, and modern ES syntax throughout the repository.
