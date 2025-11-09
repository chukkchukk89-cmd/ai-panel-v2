# Supporting Materials Handler (SMH): Serverless Architecture

This document outlines the blueprint for the Supporting Materials Handler (SMH), which is designed to integrate proprietary user data into the Maestro's context without requiring dedicated servers, external databases (beyond Firestore), or third-party vectorizing services.

The entire system is built around a **Client-Side processing mandate**. All file handling, text extraction, and content summarization must occur within the user's browser/device.

## 1. Core Mandate: Contextual Grounding without Servers

The goal is to convert user-uploaded documents (PDFs, DOCX, etc.) into a concise **Grounding Summary** that can be consistently injected into the LLM's prompt. This process utilizes **Gemini 2.5 Flash** for cost-efficient content condensation.

### Key Architectural Constraint

All heavy lifting—file processing, text extraction, and summarization—is executed **client-side** (in the user's browser) to maintain a zero-infrastructure, serverless architecture.

## 2. The File-to-Context Pipeline (The SMH Process)

The SMH converts a raw binary file into an easily injectable text summary via five distinct steps:

| Step | Action | Execution Location | Primary Tool/Model |
| :--- | :--- | :--- | :--- |
| **1. File Ingestion** | User selects a file via a standard HTML file input element. The file is read into the browser's memory. | Client (Browser) | HTML `<input type="file">` |
| **2. Text Extraction** | Client-side JavaScript libraries parse the binary file object and extract the raw, unstructured text content. | Client (Browser) | pdf.js, mammoth.js, FileReader |
| **3. Condensation** | The raw text (which may be thousands of tokens long) is sent to the LLM with a specialized prompt for summarization. | Direct Client → Gemini API | Gemini 2.5 Flash (Cost Optimized) |
| **4. Persistence** | The resulting **Grounding Summary** (max 500 words) is stored in the private Firestore path, linked to the current user and session. | Firestore (Private Data Path) | `/artifacts/{appId}/users/{userId}/material_summaries/{fileId}` |
| **5. Context Injection**| In every subsequent turn, the Maestro prepends the Grounding Summary to the **Super Prompt** before generating the bot's response. | Client (Turn Logic) | Maestro's Super Prompt |

## 3. Grounding Prompt & Context Injection

The success of the pipeline relies on generating a high-quality summary without exceeding token limits.

### A. Pre-Processing Prompt (Executed by Gemini 2.5 Flash)

This specific prompt acts as a system instruction to ensure the output is a high-density, usable reference, not a casual summary.

*   **Role:** Act as a data analyst. Your job is to condense the technical document text provided into a single, high-density Grounding Summary of no more than 500 words.
*   **Mandate:** The summary must contain all quantifiable data points, critical constraints, legal requirements, and stated objectives found in the text.
*   **Output Control:** Output ONLY the summary text.

### B. Context Injection Format (Prepend to Super Prompt)

The resulting summary is placed in a non-negotiable section of the Super Prompt to prioritize its importance.

```
**[EXISTING SUPER PROMPT HERE]**

---

**GROUNDING CONTEXT (Crucial Data Source)**
The following information must be treated as the single source of
truth for all subsequent discussion:

[The 500-word Grounding Summary is injected here.]

---
```

## 4. File Type Handling and Dependencies

To maintain a truly serverless solution, we rely on established client-side parsing libraries:

| File Type | Parsing Strategy | Required JS Library (Client-Side) | Status |
| :--- | :--- | :--- | :--- |
| **PDF (.pdf)** | Full library required to read text layers and structures. | pdf.js | Supported |
| **Word (.docx)** | Requires parsing of Office XML structure. | mammoth.js | Supported |
| **Text (.txt)** | Simple file reading. | Native Browser FileReader | Supported |
| **CSV (.csv)** | Read and convert to a plain text, bulleted list of key headers and 5 example rows. | Native Browser FileReader + basic JS parsing | Supported |
| **Unsupported** | Display a custom modal stating, "File type not supported. Please convert to PDF or TXT." | N/A | Graceful Failure |

## 5. Primo Tier Scalability (Future Enhancement)

For premium users, the initial static summary approach can be upgraded for greater context fidelity and token savings:

1.  **Advanced Grounding:** Instead of one 500-word summary, the raw text is chunked locally (e.g., 5,000 characters per chunk) and stored in Firestore.
2.  **Local Retrieval:** The Maestro uses client-side keyword matching or a lightweight, in-memory semantic search against these chunks.
3.  **Targeted Injection:** Only the **1-2 most relevant chunks** are injected into the Super Prompt for a given turn.

This dynamic approach significantly improves context fidelity and reduces per-turn input token costs, fully justifying the premium subscription tier.
