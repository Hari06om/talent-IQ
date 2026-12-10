# Talent IQ — Full-Stack Technical Interview & Coding Practice Platform

![Talent IQ](Talent_IQ.png)

Talent IQ is a high-performance full-stack technical interview preparation and peer coding platform (similar to LeetCode + CodePair). It features real-time 1-on-1 collaborative video interview rooms, Monaco-powered code editor, multi-language code execution, practice problem tracking, and comprehensive user dashboard analytics.

---

## 🛠️ Architecture & Technology Stack

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express 5 with Modular Service-Oriented Architecture
- **Database**: MongoDB with Mongoose ODM (Connection Pooling: 20 max, 5 min)
- **Authentication**: Native JWT with bcrypt password hashing, email verification, and password reset workflows
- **Security**: Helmet, dynamic CORS, rate limiting (`express-rate-limit`), request body limits, and sensitive data redaction
- **Code Execution**: Optimized external code execution supporting Piston and low-latency Paiza longpoll runner fallback
- **Real-Time Video & Chat**: Stream Video & Chat SDK with error-resilient mock fallback
- **Performance**: In-memory caching with automatic invalidation, single-pass MongoDB aggregation pipelines, compound indexes, and response compression

### Frontend
- **Framework**: React 19 + Vite
- **Data Fetching**: Axios with TanStack Query (React Query)
- **Code Editor**: Monaco Editor (`@monaco-editor/react`)
- **Video & Chat**: `@stream-io/video-react-sdk` and `stream-chat-react`

---

## 📁 Repository Structure

```
talent-iq/
├── backend/
│   ├── src/
│   │   ├── config/              # Environment, DB pooling, production logger
│   │   ├── middleware/          # JWT auth, rate limiting, error & 404 handlers, validation
│   │   ├── modules/
│   │   │   ├── auth/            # Auth service, controller, routes
│   │   │   ├── dashboard/       # Dashboard aggregation service & streak engine
│   │   │   ├── problems/        # Practice problem service & routes
│   │   │   └── submissions/     # Submission persistence & paginated history
│   │   ├── integrations/
│   │   │   └── execution/       # Code execution runner (Piston + Paiza longpoll)
│   │   ├── models/              # User, Submission, Session (Indexed)
│   │   ├── utils/               # ApiError, asyncHandler
│   │   ├── app.js               # Express application configuration
│   │   └── server.js            # Server entrypoint with graceful shutdown
│   ├── tests/                   # Automated unit, integration & benchmark tests
│   ├── .env.example             # Documented environment template
│   └── package.json
├── frontend/                    # Vite + React 19 client application
└── package.json                 # Monorepo root scripts
```

For the source-verified application flows, route map, API mapping, database relationships, and Mermaid diagrams, see [the project workflow documentation](docs/project-workflows/README.md).

---

## ⚙️ Environment Configuration

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

| Variable | Description | Default / Example |
|---|---|---|
| `PORT` | Backend HTTP port | `3000` |
| `NODE_ENV` | Environment mode (`development` or `production`) | `development` |
| `TRUST_PROXY` | Number of reverse proxies in front of the server | `0` |
| `DB_URL` | MongoDB Connection URI | `mongodb://localhost:27017/talent-iq` |
| `JWT_SECRET` | Secret key used to sign JWT authentication tokens | 32+ character random string |
| `CLIENT_URL` | Frontend client origin (for CORS and email redirect links) | `http://localhost:5173` |
| `VERNATA_LABS_MAIL_AP` | Mail API endpoint; used instead of SMTP when set. Server-side only | *(keep private)* |
| `EMAIL_HOST` | SMTP server host | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP port | `587` |
| `EMAIL_USER` | SMTP username / email address | `user@example.com` |
| `EMAIL_PASSWORD`| SMTP password / application password | `app_password` |
| `STREAM_API_KEY` | Stream API key (optional for video interviews) | `optional_key` |
| `STREAM_API_SECRET` | Stream API secret (optional for video interviews) | `optional_secret` |
| `PISTON_URL` | Custom/self-hosted Piston execution endpoint (optional) | `optional_piston_url` |

### Frontend (`frontend/.env`)

```bash
VITE_API_URL=http://localhost:3000/api
VITE_STREAM_API_KEY=your_stream_api_key
```

For Vercel deployments, configure the project root to match the deployment
settings: the repository root uses `vercel.json`, while a project rooted at
`frontend` uses `frontend/vercel.json`. Both rewrite direct client-side routes
such as `/verify-email` and `/reset-password` to the React app.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
# From repository root
npm run devlop
```

### 2. Run in Development Mode
```bash
npm run dev
```
- Backend starts at: `http://localhost:3000`
- Frontend starts at: `http://localhost:5173`

### 3. Run Automated Tests
```bash
npm test
```

### 4. Run Performance Benchmark
```bash
cd backend && node tests/benchmark.js
```

---

## 📡 API Reference

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register new user with verification email
- `POST /api/auth/login` — Login with email & password (returns JWT)
- `GET /api/auth/verify-email/:token` — Verify email address
- `POST /api/auth/resend-verification` — Resend verification email
- `POST /api/auth/forgot-password` — Request password reset link
- `POST /api/auth/reset-password/:token` — Reset password using token
- `GET /api/auth/me` *(Protected)* — Get authenticated user details
- `POST /api/auth/change-password` *(Protected)* — Change user password

### Dashboard & Analytics (`/api/dashboard`)
- `GET /api/dashboard` *(Protected)* — Returns single-pass aggregated analytics:
  - `totalSubmissions`: Total submissions count
  - `uniqueSolved`: Number of distinct problems solved
  - `easySolved`, `mediumSolved`, `hardSolved`: Difficulty breakdown
  - `currentStreak`, `bestStreak`: UTC calendar day streak metrics
  - `recentSubmissions`: Last 10 submissions

### Practice Problems (`/api/problems`)
- `GET /api/problems` — List all practice problems
- `GET /api/problems/:id` — Get single problem description and constraints

### Submissions (`/api/submission(s)`)
- `POST /api/submission` *(Protected)* — Persist code submission
- `GET /api/submissions` *(Protected)* — Get paginated submission history (`page`, `limit`, `status`, `problemId`)

### Code Execution (`/api/execute`)
- `POST /api/execute` *(Rate limited)* — Execute user code (JavaScript, Python, Java, C++, C)

### Video & Collaborative Coding Sessions (`/api/sessions`)
- `POST /api/sessions` *(Protected)* — Create a 1-on-1 interview session
- `GET /api/sessions/active` *(Protected)* — List active open sessions
- `GET /api/sessions/my-recent` *(Protected)* — List completed sessions for current user
- `GET /api/sessions/:id` *(Protected)* — Fetch session details
- `POST /api/sessions/:id/join` *(Protected)* — Join active session as participant (race-condition protected)
- `POST /api/sessions/:id/end` *(Protected)* — End session (host only)

### Chat Integration (`/api/chat`)
- `GET /api/chat/token` *(Protected)* — Get Stream chat authentication token

---

## 🔒 Security Best Practices Implemented

1. **Password Hashing**: Salted bcrypt hashing with pre-save model hooks.
2. **Brute Force Protection**: IP rate limiting on login, registration, and password recovery routes.
3. **Execution Guardrails**: Code length limit (50KB), language whitelisting, and execution timeout (8s).
4. **NoSQL Injection Defense**: Strict type validation on tokens and request parameters.
5. **Data Protection**: Automatic removal of passwords, verification tokens, and reset tokens from user serialization.
6. **Graceful Shutdown**: Intercepts `SIGTERM`/`SIGINT` to cleanly close open HTTP sockets and database pools without dropping in-flight requests.
