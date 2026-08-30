# 🎉 CymbalMart Party Planner Shopping Agent

[![Author](https://img.shields.io/badge/Author-AnuradhaSunkara27-blue.svg?logo=github)](https://github.com/AnuradhaSunkara27)
[![React](https://img.shields.io/badge/React-18.3-61DAFB.svg?logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An intelligent, production-style retail web application built for **CymbalMart**. The application transforms a host's party or event intent into a curated, budget-conscious shopping plan with automated per-guest quantity recommendations, real-time budget optimization, an active AI chatbot assistant, hands-free voice control (with Speech Recognition & Text-to-Speech), category spend analytics, and a complete final reservation checkout experience.

---

## 🌟 Key Features

```mermaid
graph TD
    A[1. Define Event & Constraints] --> B[2. AI Recommendation Engine]
    B --> C[3. Interactive Categorized Shopping List]
    C --> D[4. Real-time Budget Engine & Auto-Optimizer]
    C <--> E[5. CymbalMart Assistant Chatbot]
    C <--> F[6. Hands-Free Voice AI with TTS]
    C --> G[7. Final Plan Review & Reservation Checkout]
```

- **✨ Intelligent Event Setup**: Select from 9 event types (*Kids Birthday*, *Corporate Team Building*, *Outdoor Wedding*, *Baby Shower*, etc.), theme suggestions, numeric guest stepper, INR (₹) target budget, date picker, and constraint tags.
- **⚡ 1-Click Pre-set Scenarios**: Instant 1-click test configurations for the 3 required core user journeys.
- **🛒 Curated Retail Catalog**: 54+ realistic CymbalMart products across 11 retail categories (Tableware, Food & Beverages, Decorations, Seating, Lighting, Entertainment, Favors, Cleaning, Weather Protection, Presentation Supplies).
- **📊 Real-Time Budgeting & Optimizer**:
  - Live progress meters with color-coded status (`Within Budget`, `Near Limit`, `Over Budget`).
  - **1-Click Auto-Optimizer**: Swaps premium items for value alternatives, balances guest pack quantities, and prunes non-essentials to fit target budgets.
  - Interactive **Category Spend Distribution** visual bar chart.
- **💬 CymbalMart Assistant Chatbot**: Synchronized with active shopping list state — handles commands like *"Make this cheaper"*, *"Add 10 plates"*, *"What am I missing for an outdoor wedding?"*.
- **🎙️ Hands-Free Voice Assistant**: Web Speech API integration with states (`Ready`, `Listening`, `Processing`, `Completed`, `Error`), fallback simulation input, and Text-to-Speech (TTS) spoken voice replies with mute toggle.
- **📦 Complete Checkout & Export**: Final plan itemization table, store pickup / doorstep delivery selection, **CSV spreadsheet export**, **JSON export**, printable receipt layout, and reservation code celebration with confetti.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm` or `yarn`

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/AnuradhaSunkara27/CymbalMart-Shopping-Agent.git

# 2. Navigate to project directory
cd CymbalMart-Shopping-Agent

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/) in your browser to start planning events!

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎯 Test Scenarios

### Scenario A: Children's Birthday Party
- **Event**: Children's Birthday Party (Superhero Theme)
- **Guests**: 15 Kids | **Budget**: ₹5,000
- **Generated Plan**: Superhero photo backdrop, goodie favor bags, fruit juice boxes, cupcakes, party blowers, cake sparkler kit, obstacle course games, and paper tableware.

### Scenario B: Corporate Team Building Event
- **Event**: Corporate Team Building (Professional Theme)
- **Guests**: 50 Attendees | **Budget**: ₹25,000
- **Generated Plan**: Clip name badges & lanyards, presentation whiteboard easel, slide clicker, executive tea & coffee break kits, sparkling coolers, trivia board bundle, 100W speaker, and banquet seating.

### Scenario C: Outdoor Wedding Reception
- **Event**: Wedding Reception (Garden / Outdoor Theme)
- **Guests**: 100 Ceremony Guests | **Budget**: ₹100,000
- **Generated Plan**: 10x20ft waterproof marquee canopy tents, white resin garden chairs, buffet tables, vintage Edison festoon string lights, botanical floral centerpieces, crystal drinkware, gold rim dinner plates, and silver organza keepsake favor pouches.

---

## 📁 Project Architecture

```
cymbalmart-shopping-agent/
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Header with cart, voice, chat & GitHub link
│   │   ├── Footer.tsx              # Footer with developer credits
│   │   ├── EventForm.tsx           # Multi-step event setup & presets
│   │   ├── BudgetSummary.tsx       # Live budget metrics & category spend chart
│   │   ├── ShoppingList.tsx        # Categorized item list & filters
│   │   ├── ShoppingItemCard.tsx    # Item card with qty steppers & delete
│   │   ├── ShoppingItemEditModal.tsx # Edit modal with alternative product swap
│   │   ├── AddProductModal.tsx     # Catalog browser & custom item builder
│   │   ├── Chatbot.tsx             # Active state-synchronized AI assistant
│   │   ├── VoiceControl.tsx        # Web Speech AI with TTS voice feedback
│   │   ├── FinalPlan.tsx           # Review table, CSV/JSON export & print
│   │   ├── OrderSuccessModal.tsx   # Reservation code modal with confetti
│   │   └── ToastContainer.tsx      # Notification toasts
│   ├── context/
│   │   └── AppContext.tsx          # Global React state management
│   ├── data/
│   │   └── products.ts             # 54+ CymbalMart catalog items (₹ INR)
│   ├── services/
│   │   ├── recommendationService.ts # Heuristic AI planner & budget optimizer
│   │   ├── productService.ts       # Product catalog querying & search
│   │   ├── budgetService.ts        # Real-time calculations, breakdown & CSV
│   │   └── voiceService.ts         # Speech recognition & intent parser
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces & types
│   ├── App.tsx                     # Main stage router & provider wrapper
│   ├── main.tsx                    # React DOM entry point
│   └── index.css                   # Tailwind layers & animations
├── index.html                      # HTML5 template
├── package.json                    # Dependencies & scripts
├── tailwind.config.js              # Tailwind styling configuration
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite build configuration
```

---

## 👩‍💻 Author & Maintainer

**Anuradha Sunkara**
- GitHub: [@AnuradhaSunkara27](https://github.com/AnuradhaSunkara27)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
