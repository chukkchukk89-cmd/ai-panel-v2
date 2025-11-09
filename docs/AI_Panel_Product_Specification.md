# AI Panel: Multi-Agent Conversational System Specification

## 1. Overview and Core Concept

AI Panel is designed as a multi-agent conversational system centered around a single user interacting with a panel of up to three specialized AI agents, orchestrated by a central Gemini "Maestro" bot.

The system is engineered to function as a structured yet flexible "AI council," excelling at tasks such as debate, complex analysis, structured brainstorming, and collaborative problem-solving. The user experience combines structured turns, controlled interjections, and dynamic pacing to facilitate natural, high-quality discussions.

### Core Application Details

*   **Type:** Multi-agent conversational app
*   **Primary User Goal:** To host and manage customizable AI panel discussions on any topic.
*   **Platform:** React Native mobile app (Android & iOS)
*   **Backend:** Node.js / FastAPI (switchable to serverless if required)
*   **Data Storage:** Local-first (encrypted), with exportable transcripts.
*   **Input/Output:** Text input (optional speech-to-text) and real-time, per-token text output streaming.
*   **API Model:** Bring Your Own Key (BYOK) for LLMs; an optional Primo subscription for pooled access is planned.

## 2. Conversation Logic and Flow

The session logic is designed in two primary phases: Intent Calibration and the main Session Flow, both managed by the Maestro orchestrator.

### Opening Phase: Intent Calibration

Before the panel begins, Gemini (Maestro) engages in a one-on-one dialogue with the user to define and align the session's parameters:

1.  **Core Intent:** Clarifying the user’s primary goal (what they want to accomplish).
2.  **Desired Outputs:** Defining the required format, level of detail, and tone of the final deliverables.
3.  **Objectives & Itinerary:** Establishing conversation milestones and a staged plan, if needed.

Gemini then synthesizes this information into a **Super Prompt**—a structured system instruction distributed to all bots to ensure alignment in tone, goals, and core logic.

### Session Flow

1.  **Setup:** The user starts a session, triggering the intent calibration.
2.  **Panel Selection:** The user adds up to three AI bots, which can mix different LLM types or multiple personas from the same model.
3.  **Supporting Materials:** The user can upload optional supporting materials (PDFs, TXT, CSV, or short DOCX). These can be assigned either **per bot** (for individual specialization) or **globally** to the session memory.
4.  **Discussion:** Bots take sequential turns responding to the conversation context.
5.  **Pacing Control (Hybrid Mode):** The user explicitly approves each turn before the conversation proceeds.
6.  **Interjections:** Shadow listening (where non-speaking bots monitor the context) and interjection permissions can trigger requests for organic, spontaneous input.
7.  **Maestro Monitoring:** The Conversation Manager (Gemini) monitors context integrity, objective progress, interjection requests, and budget enforcement (token caps).
8.  **Conclusion:** The user can export or save the transcript locally, or generate comprehensive reports via Gemini's summary function.

## 3. Feature Breakdown

### Session and Bot Management

*   Create, name, and manage individual sessions.
*   Add/remove up to 3 bots per session.
*   Configure each bot's parameters: **Model type**, **Persona** (tone, expertise, objective), and **Token limit** (default 300).
*   Ability to save custom persona presets locally.

### Conversation Features

*   **User-Controlled Pacing:** Hybrid turn-based mode requiring user approval for the next turn.
*   **Shadow Listening:** Bots detect relevance via low-frequency keyword/embedding scans.
*   **Interjection Approval:** Gemini manages a relevance-priority queue and approves interjections.
*   **Objective Tracker:** A UI dropdown that tracks goals and milestones from the calibration phase, marking them as **Active**, **Pending**, or **Complete**.

### Memory Structure

*   **Global Memory:** Tracks the session summary and itinerary.
*   **User Intent Memory:** Captures the initial intent and deliverable expectations.
*   **Per-Bot Memory:** Maintains each agent’s local context and expertise alignment.
*   **Supporting Materials Handler:** Allows file uploads (PDF, TXT, DOCX, CSV) to be parsed locally and assigned to global or per-bot context through summary references or embeddings.

### The Gemini Role (Maestro)

The Maestro is the core orchestration layer, responsible for:

*   Conducting the pre-session **Intent Calibration**.
*   Generating the **Super Prompt** and **Itinerary**.
*   Enforcing **turn order and pacing**.
*   Managing the **interjection approval system**.
*   Providing post-session **summaries and reports**.
*   Retaining full **context awareness** for high-quality synthesis.

## 4. Challenges and Adopted Solutions

| Challenge | Solution Implemented |
| :--- | :--- |
| **A. Token & API Cost Control** | Token caps (300 per bot), BYOK default, Shadow listening uses low-frequency keyword/embedding checks. |
| **B. Natural Interjections** | Shadow listening with relevance flags, short interjection templates, relevance-priority queue. |
| **C. Latency & Flow** | Sequential, turn-based approval; real-time per-token rendering (no parallel calls). |
| **D. Maestro Context & Cost**| Local rules engine for trivial orchestration decisions; Gemini retains full context for reports/synthesis; caching of common orchestration responses. |
| **E. Privacy & Security**| Device keystore (KeyStore/Keychain) for keys; Local-only storage by default; AES-256 encryption for local transcripts. |

## 5. Expanded Technical Details

### 5.1 Persona Schema (JSON)

Purpose: Defines AI agent identity, tone, and parameters.

```json
{
  "name": "Analyst",
  "model": "gpt-4",
  "tone": "Analytical and precise",
  "objective_bias": "problem-solving",
  "token_limit": 300,
  "interjection_threshold": 0.65,
  "prompt_base": "You are a logical systems analyst..."
}
```

### 5.2 Conversation State Schema

Purpose: Tracks and stores live session data, updated after each turn and periodically compressed.

```json
{
  "session_id": "UUID",
  "title": "Startup Idea Review",
  "user_intent": "Find weaknesses in my business plan",
  "objectives": [
    {"goal": "Evaluate market fit", "status": "active"},
    {"goal": "Suggest 3 unique value props", "status": "pending"}
  ],
  "global_summary": "...",
  "bot_contexts": "{...}",
  "transcript": "[...]"
}
```

### 5.3 Turn/Interjection State Machine

The core conversation logic controller manages the following JSON-defined states: `await_user_input`, `bot_generating`, `await_approval`, `interjection_flagged`, and `turn_advance`.

**Flow Logic:**

1.  User sends input.
2.  Gemini/Local Rules Engine validates whose turn it is.
3.  Bot generates response, streamed per token to the UI.
4.  User approves, moving to the next bot.
5.  Shadow listening: other bots scan message embeddings and flag if relevance exceeds a set threshold.
6.  Gemini decides: allow interjection, queue the request, or ignore it.

## 6. Development Phasing (Systematic Approach)

The development will be executed in four distinct phases to ensure stability and core functionality before refinement.

### Phase 1: Foundations

1.  Build local storage and security modules (Keystore/Keychain integration).
2.  Build persona and session schemas (JSON structures).
3.  Implement UI skeleton (Session setup + basic Chat interface).

### Phase 2: Core Logic

1.  Implement the conversation state machine.
2.  Add Gemini orchestration for **Intent Calibration** and **Super Prompt generation**.
3.  Integrate per-bot token generation streaming.

### Phase 3: Refinements

1.  Add shadow listening and interjection logic.
2.  Add the objective tracker dropdown.
3.  Implement transcript export options and the final report generator.

### Phase 4: Polish and Expansion

1.  Integrate the **Supporting Materials Handler** (file upload and parsing).
2.  Add semi-auto and full auto conversational modes.
3.  Optimize UX animations, token rendering, and state caching.
