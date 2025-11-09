# Client-Side Security Model

To eliminate server hosting costs while guaranteeing privacy, we must shift to a Serverless-First, Client-Side Security Model. The key change is that the API key never leaves the user's browser/device memory after decryption, and the API calls go directly from the client to Google's endpoints.

Below is the entirely revised and optimized Security and Compliance Plan that is cost-neutral and requires no custom backend maintenance.

## Revised Security and Compliance Plan: Serverless-First Architecture

### 1. Core Mandate: Zero-Cost, Zero-Server Liability

The plan relies exclusively on Firebase's free features (Authentication, Firestore Security Rules) and browser/device-native encryption tools to achieve maximum privacy with minimum cost.

**Key Change:** The server proxy endpoint from the previous plan is eliminated. All LLM API calls are made directly from the user's device to the Gemini API endpoint.

| Component | Security Action | Least Cost Strategy |
| :--- | :--- | :--- |
| **Hosting** | Firebase Hosting or a static file host for the client application code. | Cost Neutral/Free Tier. Zero ongoing compute/server costs. |
| **API Key Transit** | DIRECT client-to-Gemini API call. The key is never routed through your infrastructure. | Zero Liability. You never handle the key on your cloud. |

### 2. API Key Security (The BYOK Guarantee)

This section is the most critical rewrite. We guarantee privacy by ensuring the key is only ever decrypted and held in the ephemeral memory of the user's device.

| Vector | Security Action | Guarantee of Privacy |
| :--- | :--- | :--- |
| **Client Storage** | Key must be encrypted locally using the browser's Web Crypto API (e.g., AES-GCM) before being stored in localStorage or IndexedDB. The encryption key should be derived from the user's session or a securely generated ephemeral key. | The key is gibberish at rest; only the user's active session can decrypt it. |
| **Client Decryption** | The key is retrieved, decrypted, and held ephemerally in JavaScript memory only for the duration of the API call. | It is never stored unencrypted on disk. The key exists only as long as the application is running. |
| **API Calls** | The client application calls the Gemini API endpoint directly (https://generativelanguage.googleapis.com/...) using the temporarily held key. | Zero Server Liability. You have guaranteed that your company is never involved in the transaction. |

### 3. Authentication & Authorization (The Firebase Foundation)

This remains the cornerstone for data integrity, leveraging free, built-in Firebase tools.

| Component | Security Action | Least Cost Strategy |
| :--- | :--- | :--- |
| **User Identification** | All data access is tied to a userId. Use the Firebase uid for authenticated users or crypto.randomUUID() for anonymous users signing in with the \_\_initial\_auth\_token mechanism. | Use built-in Firebase Auth. Requires no extra charges for basic user management. |
| **Data Integrity** | Use Firestore Security Rules to strictly enforce the public/private separation (see Section 4). | Leverage Firestore Security Rules (Free and mandatory for a secure database). |

### 4. Data Compartmentalization (Security Rules)

This structure maintains strict access control over all stored data, ensuring your public data model doesn't compromise private user data.

**A. Private Data (User-Specific)**

*   **Content:** Bot Configurations, Personal Saved Content, Per-Bot Context.
*   **Firestore Path Structure:** `/artifacts/{appId}/users/{userId}/[collection_name]`
*   **Security Rule:** `allow read, write: if request.auth.uid == userId;`
*   **PII Risk:** Low to Moderate. Guaranteed private access.

**B. Public Data (Primo / Shared Summaries)**

*   **Content:** Global Summary (if pooled), Shared Objective Itineraries.
*   **Firestore Path Structure:** `/artifacts/{appId}/public/data/[collection_name]`
*   **Security Rule:** `allow read: if request.auth.uid != null; allow write: if request.auth.uid != null;` (Allows any authenticated user to contribute/view public data.)
*   **PII Risk:** Low. Guaranteed access only to authenticated users.

### 5. LLM Data Handling & Compliance

Since you have zero servers, the compliance burden is shifted heavily to the client and your terms of use.

| Compliance Point | Security Action | Rationale |
| :--- | :--- | :--- |
| **PII & PHI (Privacy)** | Explicit User Warning: Use the Launch State Plan to explicitly warn users not to input sensitive PHI. | The LLM transaction is between the user and Google; you handle none of the data inputs. |
| **LLM Data Use** | Rely on Google's policy that content sent via the Gemini API is not used for model training, ensuring your BYOK data remains private. | Uses Google's default privacy setting for Enterprise-level assurance. |
| **Legal Output Disclaimer** | Every response must be followed by a persistent UI element: "Outputs are AI-generated and for informational purposes only. Do not rely on them for legal, financial, or medical advice." | Crucial legal protection for the Analyst and Devil's Advocate outputs. |
| **Data Residency** | Configure Firebase Firestore in a region compliant with your target users (e.g., Europe for GDPR) during initial setup. | Cost-Neutral Configuration. Ensures regional data compliance without extra cost. |

This revised plan is the secure, minimalist, server-cost-free path forward. It successfully guarantees that your company infrastructure never possesses the user's API key, making your liability for key compromise practically zero.
