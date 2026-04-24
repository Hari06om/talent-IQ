<h1 align="center">✨ Full-Stack Interview Platform ✨</h1>

![Demo App](/frontend/public/screenshot-for-readme.png)

✨ Highlights:

- 🧑‍💻 VSCode-Powered Code Editor
- 🔐 Authentication via Clerk
- 🎥 1-on-1 Video Interview Rooms
- 🧭 Dashboard with Live Stats
- 🔊 Mic & Camera Toggle, Screen Sharing & Recording
- 💬 Real-time Chat Messaging
- ⚙️ Secure Code Execution in Isolated Environment
- 🎯 Auto Feedback — Success / Fail based on test cases
- 🎉 Confetti on Success + Notifications on Fail
- 🧩 Practice Problems Page (solo coding mode)
- 🔒 Room Locking — allows only 2 participants
- 🧠 Background Jobs with Inngest (async tasks)
- 🧰 REST API with Node.js & Express
- ⚡ Data Fetching & Caching via TanStack Query
- 🤖 CodeRabbit for PR Analysis & Code Optimization
- 🧑‍💻 Git & GitHub Workflow (branches, PRs, merges)
- 🚀 Deployment on Sevalla (free-tier friendly)

---

## 🧪 .env Setup

### Backend (`/backend`)

```bash

PORT=3000
NODE_ENV=development
# MongoDB

DB_URL=your_mongodb_connection_url

# Jwt
JWT_SECRET= make a secert code

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=Your email 
EMAIL_PASSWORD= App password

# Stream Chat (optional)

STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret

# Frontend URL
CLIENT_URL=http://localhost:5173

# App Configuration
APP_NAME= TalentIQ
APP_DESCRIPTION= A comprehensive talent management platform for recruitment, employee engagement, and performance tracking.
APP_VERSION=1.0.0


```



### Frontend (`/frontend`)

```bash


VITE_API_URL=http://localhost:3000/api

VITE_STREAM_API_KEY=your_stream_api_key
```

---

## 🔧 Run the Project 

```bash

npm run build
npm install concurrently --save-dev
npm install nodemon --save-dev
cd /Volumes/Isha/talent-IQ/backend
npm install stream-chat

```

---

## 🔧 Run the Frontend

```
bash 
cd Talent-iq
npm run dev
```
