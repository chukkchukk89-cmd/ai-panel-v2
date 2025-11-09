# Combined Visual & Flow Diagram (Gemini Multi-Bot System)

## 1. Purpose and Overview

This document provides a single, authoritative reference diagram and flow map for the multi-bot system. It serves as the bridge between the abstract Gemini Prompt Framework (Deliverable 2c) and the detailed Weighted Response Logic (Deliverable 2d), making the entire orchestration system visually accessible and actionable.

The diagram is intended for use by developers, UI/UX designers, and AI orchestrators to ensure consistent implementation of the core conversation logic.

## 2. Core Components (Diagram Elements)

The system is conceptualized as a central orchestration hub (Gemini) surrounded by specialized agents and critical context layers.

| Node / Layer | Description | Function in Flow |
| :--- | :--- | :--- |
| **User Node (Center)** | The human operator. | Sends input, approves bot turns, progresses itinerary, and requests reports. |
| **Bot Nodes (3 surrounding)** | The specialized agents (e.g., Analyst, Creative, Devil’s Advocate). | Each holds a unique Archetype, Weighting Profile, and Interjection Threshold. |
| **Gemini Node (Maestro)** | The conversational orchestrator. | Manages turn order, calculates weighted relevance, approves interjections, and synthesizes memory updates. |
| **Global Summary Layer** | Concise overview of all conversation history. | Updated after each round; feeds a base 0.15 weight into every bot's calculation. |
| **Super Prompt / Objective Layer** | Core user goal and system instructions. | The highest-weighted context layer (0.35); guides bot tone and objective alignment. |
| **Supporting Materials Layer** | Parsed files, documents, and embeddings. | Provides factual grounding; weight increases significantly during review objectives. |
| **Per-Bot Context Layer** | Local memory for each bot. | Tracks recent outputs, interjection history, and archetype-specific internal state. |

## 3. Flow Diagram Concept (Textual Representation)

The diagram illustrates the flow of messages, the influence of context, and the shadow listening channels.

```
[Bot 1: Analyst]
|\
| \ <-- Shadow Listening / Interjection Influence
|  \
v   \
[Supporting Files]      [Global Summary]
|                       ^
v                       |
[Gemini Maestro] --------|
^                       |
|                       v
[User Node] ---> [Bot 2: Creative]
|                       ^
|                       |
v                       |
[Bot 3: Devil's Advocate]
```
