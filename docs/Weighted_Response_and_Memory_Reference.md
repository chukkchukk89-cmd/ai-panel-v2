# Weighted Response & Memory Reference Document

## 1. Purpose

This document provides the precise reference for how each bot determines its response, incorporates context, and interacts with the Gemini Maestro orchestration layer. This logic is the foundation of the system’s adaptive behavior and ensures:

*   **Consistent, Interpretable Behavior:** The system behaves predictably across varied conversation scenarios.
*   **Contextual Relevance:** Responses are always highly aligned with the user's ultimate goals and current discussion state.
*   **Orchestration & Interjection:** The Maestro has a clear mechanism for evaluating and approving spontaneous bot input.

## 2. Context Layers and Base Weights

Every bot's generated response is influenced by five distinct context layers. Each layer carries a base **Weight Factor (0–1)** that represents its default influence on the final output. These weights can be dynamically adjusted by Gemini based on the current objective (e.g., *increase the weight of Supporting Files during a "Review Documents" itinerary step*).

| Context Layer | Description | Usage | Example Base Weight |
| :--- | :--- | :--- | :--- |
| **User Objective & Intent** | The primary goal the user wants to achieve (e.g., "Find a new market for product X"). | Guides the **overall focus** and strategic direction of the response. | **0.35** |
| **Super Prompt** | The Gemini-synthesized system instructions for style, tone, and objective alignment. | Ensures strict adherence to the **session framing** and persona rules. | **0.20** |
| **Supporting Files** | References, summaries, or embeddings from user-uploaded documents and datasets. | Provides **factual or domain-specific reference** and grounding. | **0.15** |
| **Global Conversation Summary** | The concise overview of all previous rounds, updated by Gemini. | **Maintains coherence**, prevents repetition, and tracks established consensus. | **0.15** |
| **Other Bots’ Recent Outputs** | The latest messages from all other bots in the panel. | Enables direct **collaboration, counterpoints, or debate** within the turn sequence. | **0.15** |

## 3. Weighted Response Calculation

The decision to include, prioritize, and structure information from a context layer is determined by a three-step scoring process.

### Step 1: Score Context Relevance

For a given turn, Gemini calculates a **Relevance Score (0–1)** for each context layer against the bot's specific **Archetype** and the current **User Input**.

| Layer | Example Relevance Score | Calculation Rationale |
| :--- | :--- | :--- |
| **User Objective** | 0.9 | High relevance, as the current user query directly addresses a core objective. |
| **Super Prompt** | 0.8 | Always high relevance to maintain persona and tone. |
| **Supporting Files** | 0.6 | Moderate relevance; the files contain related data but aren't the primary topic of the current turn. |
| **Global Summary** | 0.7 | Moderate-to-high relevance; ensures the bot builds on the last agreed-upon point. |
| **Other Bots’ Output** | 0.5 | Low relevance; the bot is not directly countering or referencing the previous response. |

### Step 2: Apply Layer Weights (Weighted Contribution)

The Relevance Score is multiplied by the Layer's Weight Factor to determine the **Weighted Contribution Score**. This score prioritizes the use of the context in the generated prompt.

| Layer | Calculation | Weighted Contribution |
| :--- | :--- | :--- |
| **User Objective** | 0.9 × 0.35 | **0.315** |
| **Super Prompt** | 0.8 × 0.20 | **0.160** |
| **Supporting Files** | 0.6 × 0.15 | **0.090** |
| **Global Summary** | 0.7 × 0.15 | **0.105** |
| **Other Bots** | 0.5 × 0.15 | **0.075** |
| **Total Weighted Score** | (Sum of all Contributions) | **0.745** |

The higher the Total Weighted Score, the more confident or prioritized the bot's response will be in including that layer’s information.

### Step 3: Generate Prompt Interpretation

Gemini synthesizes a final, dynamic prompt for the bot, with context layers that have a higher Weighted Contribution Score being prioritized. The output remains an **interpretation of intent**, not a verbatim copy of the context. For example, an **Analyst** bot will prioritize context from the **User Objective** and **Super Prompt**, while a **Creative** bot might emphasize **Global Summary** and **Supporting Files**.

## 4. Interjection Logic

Interjections are controlled by the **Shadow Listening Engine** and finalized by the **Gemini Maestro** to maintain conversational flow and user control.

### Step 1: Shadow Listening

Every non-active bot continuously evaluates incoming messages (from the user and the active bot) for potential interjection relevance. This relevance score calculation is focused on a tighter set of criteria:

*   **User Intent Alignment:** Does the incoming message contradict the core goal?
*   **Archetype Expertise Match:** Is the message in the bot's specialized domain (e.g., legal risk for Devil's Advocate)?
*   **Contextual Urgency:** Is a critical piece of information (from the Global Summary or recent outputs) being ignored or misrepresented?

### Step 2: Threshold Evaluation

The calculated relevance score is compared against the bot's **Interjection Threshold (0–1)**, which is defined in the Persona/Bot Schema.

| Archetype | Interjection Threshold | Action Trigger |
| :--- | :--- | :--- |
| **Devil’s Advocate** | ≥ 0.65 | Flags high risk or critical assumption challenge. |
| **Mentor** | ≥ 0.75 | Flags major opportunity for Socratic guidance or goal refinement. |
| **Creative** | ≥ 0.85 | Flags rare opportunity for a breakthrough/novel idea that cannot wait. |

### Step 3: Gemini Approval

When a bot's relevance score meets or exceeds its threshold, the request is **queued** and sent to the Gemini Maestro for final approval. The Maestro evaluates:

*   **Weighted Response Alignment:** Is the interjection aligned with the current, highly-weighted user objective?
*   **Timing:** Is the turn sequence currently stable?
*   **Frequency:** Has the maximum interjection frequency for the current round been reached?

### Step 4: Interjection Execution

If approved, the bot's interjection is rendered mid-turn, creating a dynamic shift in the discussion. All **Context Layers** (especially the Global Summary) are immediately updated post-interjection to reflect the new conversation state, influencing all subsequent weighted responses.

## 5. Memory Architecture

The system utilizes a three-tiered, local-first, encrypted memory structure to efficiently manage conversational context.

| Memory Layer | Scope | Purpose | Update Frequency |
| :--- | :--- | :--- | :--- |
| **Global Session Summary** | Entire session | Coherent, compressed overview of the conversation's progress and findings. | After **each full round** of responses. |
| **User Intent & Objective** | Current goal / itinerary step | The unchanging anchor of the conversation; the primary weight driver. | Updated only when the user **progresses itinerary** or Gemini recalibrates. |
| **Per-Bot Context** | Bot-specific memory | Tracks recent outputs, interjection history, and archetype-specific state variables. | **Each turn** the bot is active or shadow listening. |

**Persistence Notes:**

*   Memory is stored **locally and encrypted**.
*   The system caches recent summaries and processed supporting file content to minimize redundant API calls.
*   The **Global Summary** is visible in the UI after each round for user transparency.

## 6. Workflow Integration (Summary)

The weighted logic is integrated throughout the conversation life cycle:

1.  **User Input → Weighted Scoring:** Gemini distributes input. Each bot calculates its **weighted response score** to determine priority and focus.
2.  **Response Generation:** Bots generate token-streamed output, respecting the calculated **per-layer weighting priority**.
3.  **Interjection Evaluation:** Shadow listening detects interjections; Gemini approves/queues based on the combined weighting and relevance scores.
4.  **Summary Update:** After each full round, the **Global Summary is updated**, and weights are recalculated for the next round.
5.  **Objective Tracking:** The system ensures the user maintains control; only they can progress the itinerary or request reports, while Gemini suggestions guide the next steps.

This document locks in the core logic. You've got the architecture, the development plan, the prompt framework, and now the detailed weighting logic. This is ready for development, or at least for a very intense board meeting! What's the next part of the specification you want to solidify?
