# Project State and Plan

This document provides a comprehensive overview of the AI Panel (SynapScript) project, including its vision, current state, development plan, and future potential.

## 1. Project Overview

The AI Panel is a multi-agent conversational system designed for a premium, mobile-first experience. It allows a user to interact with a panel of up to three specialized AI agents, orchestrated by a central "Maestro" bot. The system is designed to be a flexible "AI council" for tasks like debate, complex analysis, and collaborative problem-solving. The user experience is a key focus, with a "glassmorphism" UI that is both beautiful and intuitive.

The project is built on a serverless, client-side architecture, prioritizing user privacy and security by keeping all sensitive data, including API keys, on the user's device.

## 2. V1 "Luxury" Product Vision

The first viable product will be a "luxury" experience, focusing on a polished and seamless user interface that makes complex AI interactions feel effortless and intuitive.

### Key Features for V1:

*   **Glassmorphism UI:** A beautiful, modern interface with translucent panels and subtle animations that create a sense of depth and quality.
*   **Multi-Agent Conversation:** The core experience of interacting with a panel of AI agents, each with a distinct persona and purpose.
*   **Intent Calibration:** A guided onboarding experience where the "Maestro" bot helps the user define their goals for the session, ensuring that the AI panel is aligned with the user's intent.
*   **Live Visual Feedback:** The UI will provide real-time feedback on the AI's "thought process," with features like token streaming, interjection animations, and a dynamic timeline of the conversation.
*   **BYOK (Bring Your Own Key):** A secure system for users to provide their own API keys, with a strong emphasis on privacy and on-device storage.

## 3. Current State & V1 Checklist

The project is currently in the initial development phase. The core application shell is in place, but the main features are yet to be implemented.

### V1 Development Checklist:

**Phase 0: Proof of Concept (Completed)**
*   [x] Termux server with 1 endpoint.
*   [x] Gemini API integration.
*   [x] Generate Termux command from text.
*   [x] Execute command manually.

**Phase 1: MVP Backend (In Progress)**
*   [ ] SQLite database.
*   [ ] CRUD operations for automations.
*   [ ] `node-cron` scheduling.
*   [ ] Execution logging.

**Phase 2: Basic Frontend (Not Started)**
*   [ ] HTML input form.
*   [ ] Display automations list.
*   [ ] Show execution logs.
*   [ ] Manual trigger buttons.

**Phase 3: Visual Polish (Not Started)**
*   [ ] Visual block representation.
*   [ ] Emoji icons.
*   [ ] Parameter editors (sliders, dropdowns).
*   [ ] Dark mode.

**Phase 4: Beta Testing (Not Started)**
*   [ ] Fix issues.
*   [ ] Improve AI prompts based on failures.
*   [ ] Add 3-5 hardcoded templates.
*   [ ] Give to 5 friends.
*   [ ] Document every issue.
*   [ ] Fix critical bugs.

## 4. Killer App & Future Feature Integrations

### "Killer App" Ideas:

*   **The "Board of Directors":** A pre-configured panel of AI agents (e.g., "The CEO," "The CFO," "The CTO") that a user can consult for business advice. The user can present a business plan, and the "board" will debate its merits, identify flaws, and suggest improvements.
*   **The "Creative Writing Room":** A panel of AI agents (e.g., "The Storyteller," "The Editor," "The World-Builder") that can help a user write a novel, screenplay, or even a marketing campaign.
*   **The "Personal Life Coach":** A panel of AI agents (e.g., "The Motivator," "The Planner," "The Mindfulness Guru") that can help a user set and achieve personal goals.

### Future Feature Integrations:

*   **Multi-Device Sync & Pairing:** Allow users to seamlessly switch between their phone and tablet.
*   **Template Marketplace:** A place for users to share and download pre-configured AI panels and prompts.
*   **Python Runtime:** Add support for Python scripting to expand the range of possible automations.
*   **Advanced UI Automation:** Use the Accessibility Service to enable more complex and resilient UI automations.
*   **Proactive Suggestions:** Allow the AI to learn from the user's behavior and proactively suggest new automations.

## 5. Development Plan

The development will follow the phased rollout plan outlined in the `AI_Panel_Development_Roadmap.md` document. The focus will be on building a minimal but working V1 product that can be tested with real users, and then iterating based on their feedback.

The next immediate step is to complete **Phase 1: MVP Backend**, which involves setting up the SQLite database and implementing the core automation engine.
