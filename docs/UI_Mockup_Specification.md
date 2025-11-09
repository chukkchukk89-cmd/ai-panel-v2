# Updated UI Mockup: Full App with Bot Creation & Saved Content

## 1. Overall Layout & Panel Structure

The interface is designed around a symmetric, three-column grid, utilizing **glassmorphism** for a premium, lightweight feel and ensuring a mobile-first, non-intrusive experience.

| Panel / Section | Width / Placement | Description |
| :--- | :--- | :--- |
| **Main Chat Panel** | \~60-70% width, left side (primary focus) | Vertical, bottom-up scroll, featuring **token fade-in** for responses and a soft fade-out at the top for older messages. Uses a glassy background with high **rounded corners (2xl)** and subtle soft shadows. |
| **Timeline Panel** | \~20-25% width, right side | Collapsible/expandable vertical panel. Displays a scrollable and zoomable history of key decisions and topic conclusion points. |
| **Bot Creation Panel**| \~20-25% width, collapsible left | Used for configuring bot archetypes (name, avatar, personality traits, behavior toggles). Features an interactive, minimalistic glass effect UI. |
| **Saved Content Panel**| Slide-over, optional overlay | Access point for saved conversations, reports, and exported templates. Can collapse into an icon/tab or slide over the Main Chat Panel from the bottom/side. |
| **Header Bar** | Full width, top | Displays the current conversation title, search/filter, and settings icon. Transparent glass background with a subtle gradient overlay. |
| **Footer Input** | Full width, bottom | The primary chat input field with rounded edges, send/voice buttons, and a **token animation toggle**. |

## 2. Bot Creation Panel Design

This panel is designed to be highly interactive and reflective of the bot's archetype and dynamic settings.

### Appearance

*   **Aesthetic:** Glass effect background (#FFFFFF15 to #FFFFFF25), large rounded edges (2xl), and a subtle shadow for depth.
*   **Layout:** Minimalist, vertically scrollable layout.

### Components

*   **Bot Name Field:** Text input with a **subtle glow border** that activates on focus.
*   **Avatar Selector:** Circular avatars with blurry, colored edges. Users can click to select from presets or customize the color/shape.
*   **Personality Traits:** Uses horizontal **sliders or toggle switches** (e.g., *Friendly \leftrightarrow Formal, Passive \leftrightarrow Active*) to map to the bot's Super Prompt synthesis.
*   **Behavior Settings:** Toggle switches for key features like “Passive Listening” and “Interject Nod/Shake” (animation control).
*   **Preview Window:** A small, integrated area that shows the bot avatar, name, and an **example response preview** using the token fade animation to illustrate its configured style.
*   **Create / Save Button:** Features a gradient fill (#00FFC0 \rightarrow #00A8FF), a subtle hover glow, and a micro-bounce animation on click.

### Interactions

The panel can be collapsed into a small icon tab to maximize screen space for the Main Chat and Timeline. Drag-and-drop or reorder functionality for behavior modules is included for advanced customization.

## 3. Saved Content Panel

This panel offers quick, elegant access to past sessions without disrupting the current work environment.

### Appearance

*   **Aesthetic:** Slide-over from the bottom or right, featuring a softer glass blur (#FFFFFF10 \rightarrow #FFFFFF20).
*   **Typography:** Clean, consistent with the main chat for easy readability.

### Components

*   **Search Bar:** Rounded input field at the top, with a soft glow when focused.
*   **Saved Items List:** Minimal cards displaying the conversation **title**, **timestamp**, and **relevant keywords**. Hovering slightly enlarges the card.
*   **Quick Action Buttons:** Small, icon-only buttons for **Copy**, **Export**, or **Open in Chat**.
*   **Preview / Expand Button:** Opens a secondary, small slide-over to show the full transcript or summary.
*   **Sort/Filter Toggles:** Dropdown menus for sorting by date, topic, or specific bot presence.

### Interactions

The panel is fully scrollable with kinetic inertia. Cards expand smoothly with a beautiful **glass blur** effect behind them.

## 4. Timeline Panel Updates & Adjustments

The Timeline Panel visually maps the progress through the itinerary and objectives.

*   **Functionality:** Fully scrollable and zoomable when expanded.
*   **Node Integration:** Nodes now link directly to the relevant point in the main chat history and include markers if content related to that decision point has been **saved or exported**.
*   **Visuals:** Nodes use small icon **badges** and are color-coded by topic. The layout maintains **strict vertical symmetry**.

## 5. Main Chat Panel & Interaction Adjustments

This is the primary interaction surface, designed for smooth, real-time dialogue.

*   **Flow:** Maintains **bottom-up scroll** (new messages appear at the bottom) and the elegant **token fade-in** effect. Older messages fade out at the top of the viewport.
*   **Avatars:** Circular, blurry-edged avatars with the bot/user name underneath.
*   **Interactions:** The bot **interjection animations** (nod/shake) are prominent. Importantly, clicking a node on the Timeline or a card in the Saved Content panel opens a non-disruptive **panel overlay** rather than navigating away from the main chat.

## 6. Layout Symmetry & Minimalism

The design enforces a minimal, highly structured aesthetic:

*   **Grid:** Panels are aligned on a conceptual **3-column grid** (Bot Creation | Chat | Timeline).
*   **Clutter Management:** Saved Content overlays as a slide-over panel to avoid adding a permanent fourth column.
*   **Spacing:** Consistent padding (\~16-20px) and margins are used across the application; panels do not overlap unless explicitly sliding in as an overlay.
*   **Visual Language:** Minimal icons are used for clarity; no emojis are used outside of the defined bot interjection animations.

## 7. Motion & Animation

Motion is used subtly to enhance user feedback and usability.

| Feature | Animation |
| :--- | :--- |
| **Panels** | Slide in/out, subtle fade. |
| **Interactive Elements** | Hover glow, slight micro-bounce on click. |
| **Saved Content Cards** | Slide-over with glass blur, smooth card expand on click. |
| **Timeline Nodes** | Hover glow, slight scale-up, or a **pulse** when a new decision point is reached. |
| **Main Chat** | Bottom-up **token fade-in**, smooth scroll inertia. |
| **Avatars** | Passive hover highlight, bot interjection nod/shake animation. |

## 8. Comprehensive Feature Overview Table

| Component | Key Features | Interactions |
| :--- | :--- | :--- |
| **Chat Panel** | Token fade-in, bottom-up scroll, fading top messages. | Hover message to highlight, click avatar for info. |
| **Timeline Panel** | Decision/conclusion nodes, scrollable & zoomable, keywords. | Hover tooltip, click to expand slide-over. |
| **Bot Creation** | Name/avatar, traits, behavior toggles, preview window. | Scrollable, drag/drop, create/save button. |
| **Saved Content** | Search, filter, cards with keywords, quick preview. | Slide-over, card expand, open in chat. |
| **Header** | Conversation title, filter, settings. | Click filter/search, slide menus. |
| **Footer** | Input field, send button, voice toggle, token toggle. | Send animation, hover/active effects. |
| **Avatars** | Circle with blur, name underneath. | Passive hover, bot nod/shake interjections. |

This specification provides the UX blueprint for the final application, integrating the deep logic layers into a clean, symmetric, and highly interactive interface. With this, the UI team has everything they need to start wireframing. What part of the overall design are we tackling next?
