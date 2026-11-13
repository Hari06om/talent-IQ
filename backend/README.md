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
- **Centralized Email Delivery**:
  - Registration verification, welcome, and password-reset emails use the backend-only Vernata Labs Mail API client.
  - Shared responsive templates, bounded retries, request timeouts, delivery-status validation, and email-specific rate limits.
- **Hardened Security & Operations**:
  - Centralized error and 404 middleware with clean JSON responses.
  - Helmet security headers and gzip/brotli response compression.
  - Sensitive parameter logging redaction.
  - Graceful shutdown handling (`SIGTERM`/`SIGINT`).

## Development

```bash
# Install dependencies
npm install

# Configure environment variables
cp .env.example .env

# Run in development mode
npm run dev

# Run automated tests
npm test

# Run performance benchmark
node tests/benchmark.js
```

Email delivery settings are backend-only. Configure
`VERNATA_LABS_MAIL_API_URL`, `CLIENT_URL`, `APP_NAME`,
`EMAIL_REQUEST_TIMEOUT_MS`, `EMAIL_MAX_ATTEMPTS`, and
`EMAIL_RETRY_DELAY_MS` in `backend/.env`. In production, `CLIENT_URL` must be
the public HTTPS origin used for verification and password-reset links. To run
the standalone mail test, also set `EMAIL_TEST_TO_EMAIL`, `EMAIL_TEST_TO_NAME`,
`EMAIL_TEST_SUBJECT`, and `EMAIL_TEST_HTML_CONTENT`.
