# Launch State Plan: First-Time User Experience (FTUE)

## 1. Purpose and Guiding Principles

The objective of the Launch State Plan is to define a minimal, guided onboarding path for the first-time user, ensuring immediate system comprehension and high feature validation.

### Guiding Principles:

1.  **Solve BYOK First:** Address the API key requirement immediately and transparently.
2.  **Guided Discovery:** Introduce core features (Timeline, Interjections) through controlled, active demonstration.
3.  **Low Cognitive Load:** The user is **not** asked to create a bot or configure complex settings on the first run.

## 2. Phase 1: Pre-Session Onboarding (The Gate)

This phase ensures all technical dependencies are met before the conversation begins, focusing on the API Key requirement.

| Step | Action & UI Element | Purpose |
| :--- | :--- | :--- |
| **Welcome** | **Glassy Modal Overlay (Centered):** Simple, elegant welcome message: *"Welcome to AI Panel. Let's get your council aligned."* | Sets the premium tone and manages expectations. |
| **API Key Manager** | **BYOK Requirement:** Present a dedicated panel (or the Settings component). Prompt for the Gemini API Key. | The single biggest hurdle. Must be tackled first and securely. |
| **Security Note** | A minimal, persistent footnote: *"Your key is encrypted and stored locally. AI Panel does not store your key on our servers."* | Addresses critical security and trust concerns instantly. |
| **Init State** | On successful key validation, the system initializes Firebase instances and creates the first local persistence entry. | Sets up the technical foundation for the session state. |

## 3. Phase 2: Guided Council Setup (Intent Calibration)

The user is guided through the Intent Calibration process, which immediately demonstrates the Maestro's ability to set the session's structure.

| Step | Action & Maestro Role | Feature Introduction |
| :--- | :--- | :--- |
| **Load Pre-set Panel** | Maestro automatically loads the "Startup Strategists" panel (Analyst, Creative, Devil's Advocate). The **Bot Creation Panel** is temporarily disabled/hidden. | Reduces user cognitive load. Shows the **multi-agent power** immediately. |
| **Forced Calibration** | Maestro takes the first turn: *"Welcome! I'm the Maestro. To align your council, what is the core problem you want to solve in one sentence?"* | Triggers the **Synthesize Super Prompt** system instruction (Prompt 1). |
| **Super Prompt Synthesis** | After user input, a quick, subtle animation shows the Maestro synthesizing the output. | Visually confirms that the system is doing complex background work. |
| **Itinerary Preview** | The generated Itinerary (derived from the Super Prompt) is immediately visualized in the **Timeline Panel**. | Introduces the **Timeline** feature as a required part of the workflow. |

## 4. Phase 3: Core Feature Discovery (The First Turn)

This phase uses controlled, low-stakes turns to showcase the system's high-value, unique features.

| Step | Action & Event | Feature Demonstrated |
| :--- | :--- | :--- |
| **Automated Turn 1** | Maestro grants the floor to the **Analyst** (Weighted Score priority). The Analyst provides a fact-finding question or statement. | Demonstrates **Token Streaming** and **Weighted Response** (Analyst starts because data is often prioritized). |
| **Interjection Highlight** | While the Analyst streams, the **Devil's Advocate** triggers a pre-canned, low-stakes interjection. | Demonstrates **Shadow Listening** and **Interjection Logic**. The Devil's Advocate node pulses and the **nod/shake animation** appears. |
| **Summary Update** | Maestro updates the **Global Summary** (sidebar/bottom) to include the new constraint. | Introduces **Memory Architecture** and coherence management. |
| **UI Tooltip Overlay** | A simple, non-blocking overlay activates to point out the features just used:<br>1. Highlight the **Timeline Panel** (*"Your roadmap updates here."*).<br>2. Highlight the **Global Summary** (*"The memory layer ensures zero redundancy."*).<br>3. Highlight the **Bot Creation Icon** (*"Ready to customize your council? It's waiting for you."*). | **UI Feature Discovery** |

## 5. Launch State Result

The user successfully completes one full, structured round of conversation, understands the Maestro's control, and witnesses at least one **interjection**. The **Bot Creation Panel** is unlocked after the third tooltip, granting the user full control only once the system's value proposition is clear.
