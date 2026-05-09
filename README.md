# ProdTrack — Productivity Analytics Dashboard

A full-stack productivity analytics dashboard built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Express.js** with **SQLite**. Track your productivity sessions, categorize your time, and visualise trends through interactive charts — all with a polished dark SaaS aesthetic and multi-user support.

![Dashboard Screenshot](screenshots/dashboard.png)

---

## ✨ Features

- **User Authentication** — Sign up and log in with JWT-based auth. Each user's data is private and scoped to their account.
- **Dashboard Homepage** — At-a-glance summary stat cards, recent trend chart, and category split
- **CRUD Entries** — Add, edit, and delete productivity sessions with title, category, duration, date, and notes
- **Category Tracking** — Six built-in categories (Work, Study, Exercise, Personal, Meeting, Other) with colour coding
- **Interactive Charts** — Pie chart (category distribution), bar chart (category comparison), and line chart (daily trend)
- **Filtering** — Search, category filter, and date-range filter on entries
- **Responsive Sidebar** — Collapsible navigation sidebar with mobile hamburger menu
- **SQL Database** — SQLite for development, easily swappable to PostgreSQL for production
- **REST API** — Express.js backend with proper authentication middleware and user-scoped data
- **Dark Modern UI** — Professional SaaS dashboard aesthetic with smooth transitions and micro-interactions
- **Fully Responsive** — Optimised for desktop, tablet, and mobile

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev) | UI library (functional components + hooks) |
| [Vite](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS framework |
| [Recharts](https://recharts.org) | Composable charting library |
| [Express.js](https://expressjs.com) | Backend API server |
| [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) | SQLite database driver |
| [JWT](https://jwt.io) | JSON Web Tokens for authentication |
| [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | Password hashing |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 (recommended: latest LTS)
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/prodtrack.git
cd prodtrack

# Install dependencies
npm install

# Start both the backend server and frontend dev server
npm run dev
```

The backend API runs on **http://localhost:3001** and the frontend on **http://localhost:5173**.

Open [http://localhost:5173](http://localhost:5173) in your browser. Create an account or log in to get started.

### Quick Test Account

After starting the server, you can sign up with any email and password — no pre-configured accounts needed. The SQLite database is created automatically on first run.

---

## 📦 Project Structure

```
prodtrack/
├── server/
│   ├── index.js              # Express server entry point
│   ├── db.js                 # SQLite setup + schema (users, entries tables)
│   ├── middleware/
│   │   └── auth.js           # JWT generation & verification middleware
│   └── routes/
│       ├── auth.js           # Signup, login, get-me endpoints
│       └── entries.js        # CRUD endpoints for entries (user-scoped)
├── src/
│   ├── components/
│   │   ├── charts/           # ChartContainer, PieChartCard, BarChartCard, LineChartCard
│   │   ├── entries/          # EntryForm, EntryItem, EntryList, FilterBar
│   │   ├── layout/           # Layout, Sidebar, Header (with user menu)
│   │   └── ui/               # StatCard, Modal, EmptyState
│   ├── context/
│   │   ├── AuthContext.jsx    # Auth state (login, signup, logout, token)
│   │   └── AppContext.jsx     # Entries state (API-backed CRUD)
│   ├── hooks/
│   │   └── useLocalStorage.js # Persistent state hook (used for JWT token)
│   ├── lib/
│   │   └── api.js            # API client (fetch wrapper with auth headers)
│   ├── pages/
│   │   ├── Login.jsx         # Login / Sign Up page
│   │   ├── Dashboard.jsx     # Home page with stats & mini charts
│   │   ├── Entries.jsx       # Entry management page
│   │   └── Analytics.jsx     # Full-size charts page
│   ├── utils/                # constants, helpers
│   ├── App.jsx               # Root with auth gating and hash routing
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind import + custom styles
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔐 Authentication & Multi-User Support

- Users sign up with name, email, and password
- Passwords are hashed with **bcryptjs** before storage
- **JWT tokens** (7-day expiry) are used for API authentication
- All entry endpoints are protected — users can only see and modify their own data
- Token is stored in `localStorage` and sent via `Authorization: Bearer` header

---

## 🖥 Deployment

### Backend (API Server)

Deploy the backend to a service that supports Node.js:

**Option A: Railway** (recommended — free tier available)
```bash
# Install Railway CLI
npm i -g @railway/cli
railway login
railway init
railway up
```
Set the root directory to the project root and start command to `node server/index.js`.

**Option B: Render**
- Create a new **Web Service**
- Build command: `npm install`
- Start command: `node server/index.js`
- Set environment variable: `JWT_SECRET` (a random string for production)

### Frontend (Vite SPA)

**Vercel** (one-click deploy):
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import repository
4. Add environment variable: `VITE_API_URL` = your deployed backend URL (e.g., `https://your-api.railway.app/api`)
5. Click **Deploy**

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3001` | Backend server port |
| `JWT_SECRET` | dev secret | Secret key for JWT signing (set in production!) |
| `VITE_API_URL` | `http://localhost:3001/api` | Backend API URL for the frontend |

---

## 🧪 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend + frontend concurrently |
| `npm run client` | Start frontend dev server only |
| `npm run server` | Start backend API server only |
| `npm run build` | Build frontend for production |
| `npm run preview` | Preview production build locally |
| `npm run start` | Start backend in production mode |

---

## 🗄 Database

**Development:** SQLite via `better-sqlite3` (zero-config, file-based)

**Production:** Can be swapped to any SQL database:
- **PostgreSQL** — swap `better-sqlite3` for `pg` with minor changes
- **Vercel Postgres** / **Neon** — serverless Postgres for Vercel deployments
- **Supabase** — managed Postgres with built-in auth (can replace the custom auth)

The schema is simple — two tables (`users`, `entries`) with a foreign key relationship.

---

## 🎨 Design Decisions

- **Own Express backend** — no third-party BaaS dependency; full control and portfolio value
- **Hash-based routing** — keeps frontend simple with no extra router dependency
- **Optimistic UI updates** — entries appear immediately in the UI, then sync with the server
- **Context API** — simple state management with `useContext` (AuthContext + AppContext)
- **No external icon library** — inline SVGs keep the bundle small

---

## 📸 Screenshots

<!-- Place your screenshots in the screenshots/ folder and uncomment below -->

<!--
| Dashboard | Entries | Analytics |
|-----------|---------|-----------|
| ![Dashboard](screenshots/dashboard.png) | ![Entries](screenshots/entries.png) | ![Analytics](screenshots/analytics.png) |

| Login | Sign Up |
|-------|---------|
| ![Login](screenshots/login.png) | ![Sign Up](screenshots/signup.png) |
-->

---

## 📄 License

MIT — feel free to use this project for your portfolio, learning, or as a starting point for your own dashboard.

---

Built with ❤️ for a frontend engineering portfolio.
