# Efficiency & Performance — Aura Air

Aura Air is built for high speed and minimal resource usage. During severe winter smog emergencies, users need instant access to atmospheric readings, safe commute advisories, and indoor air hacks without slow page loads or heavy battery drain.

---

## 1. Client-Side Rendering & Network Optimization

### 1.1 Fast Static Generation & Streaming Bundles
* Built with Next.js 16 with pre-rendered static shells and dynamic API streaming.
* Core dashboard loads in `< 400ms` with zero heavy UI framework overhead.
* Icons are treeshaken from `lucide-react`, ensuring the bundle size remains exceptionally light.

### 1.2 Multi-Tab State Preservation
* Tab switching between *Low-Emission Routine*, *Indoor Air Hacks*, *Sustainable Impact Engine*, *Community Watch*, and *Aura Copilot* happens instantly on the client without unnecessary network re-fetches.

---

## 2. GenAI Latency Reduction & Caching

### 2.1 In-Memory SHA-256 LRU Cache
* All AI routine generations, room hacks, and lifestyle alternative queries are hashed using SHA-256 and stored in an in-memory 100-entry LRU cache.
* Subsequent requests for the same city, lifestyle profile, or room type are resolved in **`< 5ms`**, bypassing the Gemini network round-trip and conserving API quotas.

### 2.2 Smart Fallback Pipelines
* Pre-compiled deterministic fallbacks ensure that even on first-time city selection or cold-starts, the UI renders immediately without waiting for background model inference.

---

## 3. Computational Impact Modeling

### 3.1 Vectorized Emission Computations
* Quantitative reductions in $CO_2$ (kg) and particulate matter ($PM_{2.5}$ g) are computed locally in client memory using pre-calculated emission factors, providing instantaneous visual feedback when users commit to sustainable habits.
