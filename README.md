# ✈️ AiTripPlanner

An intelligent, full-stack trip planning application that generates personalized day-wise travel itineraries using AI. Built with **Next.js**, **Node.js**, **MongoDB**, **Redis**, and powered by the **Groq (LLaMA)** and **Google Gemini** APIs.

---

## 📌 What Problem Does It Solve?

Planning a trip is time-consuming. You need to:
- Research attractions at each destination
- Check the weather forecast
- Find hotels nearby
- Build a logical day-by-day schedule
- Estimate total costs across transport, stay, food, and activities

**AiTripPlanner** does all of this automatically — in seconds. You tell it where you're going, when, your budget, and your travel style. The AI takes care of the rest.

---

## 💡 Why I Built It

I wanted to build something that felt like a real product — not just a CRUD app. This project was an opportunity to combine:

- Asynchronous job processing with real-time feedback
- Multi-API orchestration (AI + Places + Weather + Images)
- Structured AI output validation with Zod
- A clean, responsive frontend with live progress streaming

It also taught me how to design a system where the AI is a **controlled, validated component** in a larger pipeline — not a black box.

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Node.js + Express** | REST API server |
| **MongoDB + Mongoose** | Trip and user data persistence |
| **Redis** | In-memory caching + pub/sub messaging |
| **BullMQ** | Background job queue for AI trip generation |
| **Groq SDK (LLaMA)** | Primary AI model for itinerary generation |
| **Google Gemini API** | Secondary AI model |
| **Zod** | Strict AI response validation |
| **JWT + bcrypt** | Authentication (local + Google OAuth) |
| **PDFKit + QRCode** | PDF export with QR code for sharing |
| **SSE (Server-Sent Events)** | Real-time trip generation progress |

### Frontend
| Technology | Purpose |
|---|---|
| **Next.js 15 (App Router)** | React framework with SSR/CSR |
| **TypeScript** | Type-safe frontend |
| **Tailwind CSS** | Styling |
| **React Context + useReducer** | State management |
| **Fetch API** | HTTP client with auth handling |

### External APIs
| API | Purpose |
|---|---|
| **Geoapify Places API** | Fetching attractions and hotels near destinations |
| **Open-Meteo API** | Free weather forecast (up to 16 days) |
| **Unsplash API** | Attraction images |

---

## 🏗️ How It Works Internally

### Trip Generation Pipeline

```
User submits trip form
        │
        ▼
POST /api/ai/response
        │
        ▼
Trip saved to MongoDB (status: "pending")
        │
        ▼
Job enqueued in BullMQ → TripAIQueue
        │
        ▼
Frontend opens SSE connection → GET /api/sse/:tripId
        │
        ▼
BullMQ Worker picks up the job:
  ├── [5%]  Fetch attractions (Geoapify, cached in Redis 24h)
  ├── [5%]  Fetch hotels (Geoapify, cached in Redis 24h)
  ├── [5%]  Fetch weather forecast (Open-Meteo, cached 6h)
  ├── [5%]  Attach images (Unsplash)
  ├── [50%] Build structured prompt → send to Groq AI
  ├── [70%] Validate AI JSON response with Zod
  ├── [90%] Enrich activities with attraction images & IDs
  └── [100%] Save AIResponse to MongoDB, notify SSE
        │
        ▼
Redis Pub/Sub publishes progress events → Subscriber pushes to SSE clients
        │
        ▼
Frontend receives live progress updates and renders the trip
```

### Key Design Decisions

**1. Async Queue + SSE (not blocking HTTP)**

Trip generation takes 10–30 seconds. Instead of holding an HTTP connection open, the backend immediately returns a `tripId`, enqueues the work in BullMQ, and streams progress back to the frontend over SSE. This keeps the API responsive and allows multiple trips to generate concurrently (worker concurrency: 5).

**2. Redis Pub/Sub for SSE delivery**

The BullMQ worker and the SSE HTTP handler run in the same Node process but are decoupled. The worker publishes `trip-status` events to a Redis channel; a subscriber in `index.js` listens and pushes those events to the connected SSE client for that `tripId`.

**3. Layered AI Prompt Engineering**

The AI prompt is built from structured sections:
- Trip metadata (dates, budget, style, group)
- Per-destination attractions (ranked by score, pruned to minimal fields to save tokens)
- Weather advice per destination

The system prompt enforces strict JSON-only output with explicit rules for time formatting, cost calculation, `recommendationId` matching, and weather-based scheduling.

**4. Zod Validation of AI Responses**

The AI's JSON output is validated against a strict Zod schema before being saved. The `costBreakdown.total` is **auto-corrected** to always equal `transport + stay + food + activities`, regardless of what the AI outputs. This prevents bad data from reaching the frontend.

**5. Two-tier Attraction Data (full vs ai)**

Attractions are fetched and ranked once, then split into two representations:
- **`full`** — complete objects stored in MongoDB for display
- **`ai`** — minimal objects (id, name, score, categories) sent to the AI to reduce token usage

**6. Redis Caching Layer**

All expensive external API calls are cached in Redis:
- Attractions: 24 hours (rarely change)
- Hotels: 24 hours
- Weather: 6 hours (updates during the day)

**7. Trip Replanning**

Users can modify an existing trip (change dates, budget, travel style, or give free-text instructions). The replan prompt sends a compact version of the existing itinerary alongside only the changed fields, so the AI preserves unchanged days and modifies only what's affected.

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB (local or Atlas)
- Redis (local or Redis Cloud)
- API keys for: Groq, Geoapify, Unsplash, Google OAuth (optional)

### 1. Clone the repository

```bash
git clone https://github.com/Chakrapani-behera/AiTripPlanner.git
cd AiTripPlanner
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5000

# MongoDB
MONGO_URI=mongodb://localhost:27017/aitripplanner

# Redis
REDIS_URL=redis://localhost:6379

# AI
GROQ_API_KEY=your_groq_api_key

# Places & Images
GEOAPIFY_API_KEY=your_geoapify_api_key
UNSPLASH_ACCESS_KEY=your_unsplash_access_key

# Auth
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Start the backend:

```bash
node index.js
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file inside `frontend/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The app will be available at **http://localhost:3000**.

---

## 📡 API Overview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/signup` | Register with email/password |
| `POST` | `/api/auth/login` | Login, receive JWT cookie |
| `POST` | `/api/auth/google` | Google OAuth login |
| `POST` | `/api/ai/response` | Submit trip → enqueue job |
| `GET` | `/api/trips/getAllTrips` | List all trips for user |
| `GET` | `/api/trips/:tripId` | Get a single trip with AI response |
| `GET` | `/api/sse/:tripId` | SSE stream for trip generation progress |
| `POST` | `/api/trips/:tripId/replan` | Replan an existing trip |
| `POST` | `/api/trips/:tripId/share` | Generate a shareable link |
| `DELETE` | `/api/trips/:tripId/share` | Revoke shareable link |
| `GET` | `/api/trips/:tripId/pdf` | Download trip as PDF |
| `GET` | `/api/public/share/:token` | View a shared trip (no auth required) |
| `GET` | `/api/places/autocomplete` | Search places (Geoapify autocomplete) |

---

## ✨ What Makes It Technically Interesting

1. **Real-time progress with SSE + Redis Pub/Sub** — The frontend streams live generation progress (0% → 100%) without polling or WebSockets.

2. **Structured prompt engineering** — The AI is given ranked, deduplicated attraction data and strict output rules. `recommendationId` links in the AI response are cross-referenced back to real database records.

3. **Zod-enforced AI output** — The AI response is treated as untrusted input. Every field is validated and coerced. The cost total is mathematically corrected if it's wrong.

4. **Intelligent caching** — Geoapify and weather data are cached in Redis with appropriate TTLs, so repeated trips to the same destination don't burn API quota.

5. **Trip replanning with minimal prompt** — The replan sends a compact diff of only changed fields + a stripped previous itinerary, keeping token usage low while preserving unchanged days.

6. **PDF export with QR code** — Trips can be exported as a formatted PDF. Each PDF includes a QR code pointing to the shared trip URL, generated dynamically with PDFKit + qrcode.

7. **Attraction scoring & ranking** — Attractions fetched from Geoapify are scored and ranked based on category weights, trip duration, and travel style before being sent to the AI — so the AI gets the *best* options, not random ones.

---

## 📂 Project Structure

```
AiTripPlanner/
├── backend/
│   ├── config/          # DB and OAuth config
│   ├── controllers/     # Route handler logic
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose schemas (Trip, User, AIResponse)
│   ├── queue/           # BullMQ queue + worker + job handlers
│   ├── redis/           # Redis client, publisher, subscriber
│   ├── routers/         # Express route definitions
│   ├── services/
│   │   ├── ai/          # Prompt builders (trip + replan) + system prompt
│   │   ├── attraction/  # Fetch, rank, score attractions
│   │   ├── hotel/       # Fetch, rank, score hotels
│   │   ├── weather/     # Fetch + summarize weather forecasts
│   │   ├── image/       # Attach Unsplash images to attractions
│   │   ├── pdf/         # PDF generation sections
│   │   └── share/       # Share token creation + trip sanitization
│   ├── sse/             # SSE connection manager
│   ├── validators/      # Zod schemas for AI output + trip input
│   └── index.js         # Express app entry point
│
└── frontend/
    ├── app/             # Next.js App Router pages
    ├── components/
    │   ├── layout/      # Navbar, profile menu
    │   ├── trip/
    │   │   ├── CreateTrip/   # Trip creation form components
    │   │   ├── TripById/     # Trip view (days, hotels, weather, replan)
    │   │   └── myTrip/       # My trips list
    │   └── ui/          # Reusable UI primitives
    ├── context/         # Auth context
    ├── hooks/           # Custom hooks (PDF download, place search, share)
    ├── lib/
    │   ├── api/         # API call functions
    │   ├── types/       # TypeScript types
    │   └── utils/       # Safe API call wrapper
    └── reducers/        # Trip and replan state reducers
```

---

## 📄 License

MIT
