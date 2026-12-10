// Loaded before every test file. These win over backend/.env, so tests never
// use a private secret or the real mail service.
Object.assign(process.env, {
  JWT_SECRET: "test-only-jwt-secret-0123456789abcdef",
  CLIENT_URL: "http://localhost:5173",
  APP_NAME: "TalentIQ",
  VERNATA_LABS_MAIL_API_URL: "https://mail.invalid/send",
  EMAIL_REQUEST_TIMEOUT_MS: "1000",
  EMAIL_MAX_ATTEMPTS: "1",
  EMAIL_RETRY_DELAY_MS: "0",
});
