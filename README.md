# HeartHeal - Your Compassionate Breakup Companion

A beautiful, empathetic AI chat application designed to support people going through breakups and relationship difficulties. Chat with Google Gemini or Llama 3 (via Groq) for relationship advice, emotional support, and healing guidance — **100% free to use**.

## Features

- **AI Chat Support** — Chat with Gemini or Llama 3 for empathetic, thoughtful relationship advice (both FREE)
- **Real-time Streaming** — Responses stream in real-time for a natural conversation feel
- **Mood Tracking** — Select how you're feeling to personalize the conversation
- **Conversation Starters** — Pre-written prompts to help you open up
- **Daily Affirmations** — Healing affirmations to brighten your day
- **Dark/Light Mode** — Switch between themes for comfortable use anytime
- **Mobile Responsive** — Beautiful on all screen sizes
- **Provider Toggle** — Switch between Google Gemini and Groq (Llama 3) models

## Getting Started

### Prerequisites

- **Node.js** 18+ installed ([download here](https://nodejs.org/))
- A FREE API key from at least one of:
  - [Google AI Studio](https://aistudio.google.com/app/apikey) (for Gemini — free)
  - [Groq Console](https://console.groq.com/keys) (for Llama 3 — free)

### Setup

1. **Install dependencies:**
   ```bash
   cd heart-heal
   npm install
   ```

2. **Set up your API keys:**
   ```bash
   cp .env.local.example .env.local
   ```
   Then edit `.env.local` and add your API key(s).

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the app:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **AI Providers:** Google Gemini (free), Groq / Llama 3 (free)

## Important Note

HeartHeal is an AI companion and **not a replacement for professional mental health support**. If you or someone you know is in crisis, please contact:

- **988 Suicide & Crisis Lifeline:** Call or text 988 (US)
- **Crisis Text Line:** Text HOME to 741741
- **International Association for Suicide Prevention:** https://www.iasp.info/resources/Crisis_Centres/
