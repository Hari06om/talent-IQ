# Talent IQ Backend Service

Modular, high-performance Node.js / Express 5 backend for Talent IQ.

## Features & Improvements
- **Service-Oriented Architecture**: Clean separation between controllers, business logic services, and database models.
- **Optimized MongoDB Access**:
  - Connection pooling (20 max connections, 5 min connections).
  - Compound indexes on `Submission`, `Session`, and `User`.
  - Single-pass `$facet` aggregation pipeline for the user dashboard.
  - `.lean()` projection queries for read-heavy operations.
- **Accurate Dashboard Engine**:
  - Streak calculation based on UTC calendar day transitions.
  - Accurate deduplicated counts for Easy, Medium, and Hard solved problems.
  - 30-second process-local cache with automated invalidation upon new submissions.
- **Resilient Code Execution**:
  - Dual support for Piston API and Paiza longpoll runner fallback.
  - Execution timeout (8s), code length limit (50KB), and language whitelist.
  - Rate limiting (20 executions/minute).
- **Hardened Security & Operations**:
  - Centralized error and 404 middleware with clean JSON responses.
  - Helmet security headers and gzip/brotli response compression.
  - Sensitive parameter logging redaction.
  - Graceful shutdown handling (`SIGTERM`/`SIGINT`).

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run automated tests
npm test

# Run performance benchmark
node tests/benchmark.js
```
