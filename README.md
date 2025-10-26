A simple frontend chat app built using **React**, **TypeScript**, **Material-UI (MUI)**, and **Zustand**.  
It follows the flow and layout from the provided Figma design — a home screen with prompt cards and a chat screen with messages.

---

## Features
- Two main screens:
  - **New Chat** – start a new conversation from predefined prompt cards.
  - **Active Chat** – chat interface with messages and input box.
- Uses **Zustand** for local state.
- Auto-scrolls to the latest message.
- Clean and minimal UI based on the Figma reference.
- Written fully in **TypeScript** for type safety.

---

## Folder Structure

frontend/
├── public/
│ └── index.html
├── src/
│ ├── App.tsx # Main layout
│ ├── index.tsx # Entry point
│ ├── index.css # Global styles
│ ├── components/
│ │ ├── Sidebar.tsx # Left sidebar
│ │ ├── MessageBubble.tsx # Message UI
│ │ └── ChatInput.tsx # Message input
│ ├── pages/
│ │ ├── NewChat.tsx # Home screen
│ │ └── ActiveChat.tsx # Chat screen
│ ├── store/useChatStore.ts # Zustand global store
│ └── types/message.ts # Type definitions
└── README.md

---

## 🧠 How It Works
1. App starts on **New Chat** page with prompt cards.  
2. Clicking a card or the **New** button creates a new chat.  
3. Sidebar shows all chats. Selecting one opens it in **Active Chat** view.  
4. Typing and sending a message updates local state.  
5. A fake assistant reply appears after a short delay.  
6. Everything runs fully on the client side — no backend needed.

---

## ⚙️ Getting Started

### 1️⃣ Install dependencies

npm install

npm start

Visit http://localhost:3000
