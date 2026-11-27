# System Architecture & Technical Specifications — Aura Air

Aura Air is architected as an intelligent, resilient, and responsive environmental health platform designed to help urban families and communities mitigate the health impacts of severe winter smog and urban air pollution.

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    Client[Next.js 16 Client / React 19] --> Edge[Edge Gateway / CDN]
    Edge --> AppRouter[App Router & Server Components]
    
    subgraph UIModule [Modular Frontend Architecture]
        Nav[AuraNavbar - Global Telemetry & City Switcher]
        Radar[Smog Radar & Hourly Exposure Matrix]
        Routine[Low-Emission 24h Routine Planner]
        IAQLab[Indoor Air Quality Room Lab & DIY Advisor]
        Impact[Sustainable Alternatives & Direct Impact Simulator]
        Community[Family & Neighborhood Smog Watch]
        CopilotModal[Aura Smog Copilot Context Drawer]
    end

    AppRouter --> UIModule

    subgraph APILayer [Next.js API Layer]
        APIAir[/api/air - Live AQI & Pollutant Telemetry]
        APIRoutine[/api/air/routine - Gemini Routine Generation]
        APIIAQ[/api/air/iaq-hacks - Room-by-Room Interventions]
        APIAlt[/api/air/alternatives - Quantitative Impact Metrics]
        APICopilot[/api/air/copilot - Conversational Smog Guidance]
    end

    UIModule --> APILayer

    subgraph CoreServices [Core Engineering & AI Engines]
        AirService[UrbanAirService - Atmospheric Modeling & LRU Cache]
        GeminiEngine[Google Gemini 3.5 Flash / Generative AI Engine]
        DBService[Firestore / Local JSON Hybrid Persistence]
    end

    APILayer --> CoreServices
```

---

## 2. Core Architectural Pillars

### 2.1 Real-Time Atmospheric & Inversion Modeling
* **Multi-Pollutant Tracking**: Evaluates $PM_{2.5}$, $PM_{10}$, $NO_2$, $CO$, $O_3$, and $SO_2$.
* **Thermal Inversion Detection**: Models boundary layer dynamics during winter cold fronts where trapped ground air prevents particulate dispersion.
* **Diurnal Solar Windows**: Calculates solar mixing peaks (typically 13:00 - 15:30) when ground temperatures rise enough to disperse stagnant soot layers.

### 2.2 GenAI-Powered Routine & Exposure Optimization
* **Contextual Prompts**: Ingests city AQI, inversion severity, and household profile (*Family with Children, Daily Commuters, WFH, Senior Household*).
* **Deterministic Fallback Pipeline**: If external API quotas or network latencies occur, the system immediately serves rigorously modeled baseline routines without user disruption.

### 2.3 Low-Latency Caching Engine
* **SHA-256 LRU Cache**: Implements an in-memory 100-entry Least Recently Used (LRU) cache for Gemini responses, ensuring sub-50ms repeat response times for identical atmospheric and lifestyle queries.

### 2.4 Quantitative Impact Engine
* **Direct Emission Coefficients**: Employs real-world emissions factors to calculate immediate daily $CO_2$ (kg) and fine particulate matter ($PM_{2.5}$ g) avoided when users substitute high-emission habits with sustainable alternatives.

---

## 3. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16.4.6 (App Router, Webpack optimization) |
| **Frontend** | React 19, Tailwind CSS 3.4, Lucide React Icons |
| **Artificial Intelligence** | Google Gemini 3.5 Flash via `@google/generative-ai` & `@google/genai` |
| **Language & Typings** | TypeScript 5.5.4 (Strict Type Checking) |
| **Storage & Persistence** | Google Cloud Firestore & local JSON atomic failover store |
| **Security & Auditing** | Strict Input Sanitization, OWASP Top 10 defenses |
