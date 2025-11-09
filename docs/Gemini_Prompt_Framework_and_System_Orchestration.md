# Gemini Prompt Framework & System Orchestration

## 1. Purpose and Approach

### Objective

The primary objective of the Gemini Prompt Framework is to enable **dynamic orchestration** of multi-bot conversations. It achieves this by utilizing generalized prompt structures, which are interpreted by **intent and context** rather than relying on literal, static user prompts.

### Key Goals

1.  Ensure all bot responses are deeply **aligned with user objectives**, context, and conversation history.
2.  Support advanced features like **shadow listening and interjections** without predefining rigid, static prompts.
3.  Provide a clear **visual and conceptual mapping** of conversation flow for both development and design teams.
4.  Establish a **scalable, interpretable orchestration logic** to handle varied conversation types efficiently.

### Core Idea

The system defines **prompt archetypes** that describe the intended function, role, and weighting factors of the bot. **Gemini interprets these archetypes in context** during the conversation turn, dynamically generating the actual response wording. This ensures flexibility while
maintaining structural integrity.

## 2. Generalized Prompt Framework

Bot identity and intent are defined using a structured archetype, which is an interpreted schema
rather than a static string.

### Prompt Archetype Structure (Interpreted by Gemini)

| Component | Description |
| :--- | :--- |
| **Role** | The “hat” the bot is wearing (e.g., Analyst, Devil’s Advocate, Mentor, Creative, Moderator). |
| **Intent** | What the bot is trying to accomplish (e.g., explore alternatives, summarize, question assumptions, give advice). |
| **Context Scope** | Which context layers the bot utilizes (user objective, Super Prompt, global summary, recent outputs, supporting files). |
| **Weighting Factors** | How heavily each context layer influences the response (numeric or ranked priorities). |
| **Interjection Permission** | Boolean or threshold score for whether the bot is allowed to interject mid-turn. |
| **Output Style** | The desired level of verbosity, overall tone, or required reasoning style. |

### Example Archetypes (Abstracted)

*   **Analyst:** “Evaluate the current idea using all context; prioritize alignment with user objective; flag weaknesses.”
*   **Creative:** “Generate new alternatives inspired by context; allow novelty > strict correctness.”
*   **Devil’s Advocate:** “Challenge assumptions; focus on edge cases; interject only if relevance threshold exceeded.”
*   **Mentor:** “Guide user with Socratic questioning; keep tone supportive; summarize as needed.”
*   **Synthesizer:** “Combine multiple bot outputs into coherent summary; maintain objective alignment; prepare report-ready text.”

### Interpretation Process

Gemini interprets the chosen archetype by fetching the specified context layers, applying the
designated weights, and then deciding on the interjection logic. Since the final wording is
**dynamically generated**, the system remains flexible across numerous scenarios while always
maintaining the defined structure.

## 3. Visual Aid: Conceptual Orchestration Map

The following diagram provides a conceptual map of the multi-bot orchestration system for
development and design teams.

### Diagram Elements

1.  **Central User Node:** Initiates conversation, approves turns, and progresses the itinerary.
2.  **Bot Nodes (up to 3):** Each is defined by its archetype, weighting profile, and interjection capability.
3.  **Gemini Node (The Maestro):** Observes all nodes, updates global context, approves interjections, and manages the Super Prompt.
4.  **Edges (Connections):**
    *   **Message Edges (Solid Arrows):** The primary communication flow: User → Active Bot → Gemini → Next Bot.
    *   **Interjection Edges (Dashed Arrows):** The request flow: Inactive Bot → Gemini → Active Bot/User.
    *   **Context Edges (Internal):** Global Summary, per-bot memory, and supporting files feeding into the weighted response calculations.
5.  **Layered Context Boxes (Around Gemini):** Shadow Listening Layer, Memory & Summary Layer, User Objective Layer, and Supporting Materials Layer.

### Visual Concept Key

*   **Arrows:** Represent message flow.
*   **Dashed Arrows:** Represent interjection requests or context influence.
*   **Edge Weights:** Visually imply the response weighting (e.g., thickness proportional to influence).

## 4. Scenario-Based Conversation Examples

These scenarios illustrate the varying complexity layers and demonstrate how the Gemini
Maestro orchestrates the flow.

### Scenario 1: Simple Q&A

*   **Setup:** User asks a single question about a product feature.
*   **Bots:** Analyst, Creative, Mentor.
*   **Flow:** User asks question → **Analyst** evaluates pros/cons → **Creative** suggests novel solutions → **Mentor** asks guiding Socratic questions.
*   **Complexity: Low** — single turn per bot, no interjections.

### Scenario 2: Objective-Driven Discussion

*   **Setup:** User has a primary goal (e.g., launch a new marketing campaign).
*   **Bots:** Analyst, Devil’s Advocate, Synthesizer.
*   **Flow:** Gemini asks user to clarify exact objectives (Calibration) → **Analyst** evaluates options aligned with the objective → **Devil’s Advocate** raises risks/edge cases → **Synthesizer** summarizes options and flags unresolved issues.
*   **Complexity: Medium** — weighted responses, context-aware interjections possible, and user-approved turns.

### Scenario 3: Multi-Round Iteration

*   **Setup:** User uploads data (market research) and wants a strategy.
*   **Bots:** Analyst, Creative, Mentor.
*   **Flow:** Gemini generates Super Prompt + itinerary → **Analyst** interprets uploaded data and conversation history → **Creative** generates alternatives → **Mentor** probes user understanding → **Global Summary** updated → **User** approves next round, forcing bots to re-weight responses based on the updated summary.
*   **Complexity: Medium-High** — multiple rounds, dynamic weighting, memory updates.

### Scenario 4: Interjection-Heavy Debate

*   **Setup:** User wants feedback on a complex business plan.
*   **Bots:** Devil’s Advocate, Analyst, Synthesizer.
*   **Flow:** **Analyst** begins evaluation → **Devil’s Advocate** detects a high-risk keyword and requests interjection mid-turn → **Gemini** approves → **Synthesizer** combines Analyst + Devil’s Advocate outputs → **User feedback** adjusts weighting for the next round.
*   **Complexity: High** — interjections, weighting recalculation, multi-bot coordination.

### Scenario 5: Full Session with Supporting Files

*   **Setup:** User runs a multi-objective session (product, marketing, legal review); uploads multiple files.
*   **Bots:** Analyst, Creative, Devil’s Advocate.
*   **Flow:** **Gemini** calibrates user intent & multiple objectives → **Analyst** evaluates supporting files, produces analysis → **Creative** proposes alternatives & interjects based on relevance → **Devil’s Advocate** highlights risks, interjects as needed → **Global Summary** updated after each full round → **User** progresses itinerary, **Gemini** suggests the next objective → **Synthesizer** may be called upon to produce a draft report for user review.
*   **Complexity: Very High** — multi-objective, weighted responses, interjections, context updates, multi-round dynamics.

## 5. How This Document Helps

This document serves as a foundational guide for the system's development:

*   **Development Guide:** Clearly shows how conversation orchestration, interjections, and **weighted responses** are conceptually structured.
*   **Design Reference:** The visual aid gives UI/UX teams a clear map for designing the interface elements (like interjection badges and context layers).
*   **Bot Implementation:** Defines generalized archetypes for flexible, goal-oriented response generation.
*   **Testing & QA:** The scenarios can be directly used for unit and integration tests of the core conversation logic.

This framework is the blueprint for smart responses. If you're ready to get down to the brass tacks of the system's "brain," drafting a "**Weighted Response & Memory Reference Document**" to define the explicit calculation and score thresholds would be the next logical step. Does that sound like a plan?

