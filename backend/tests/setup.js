// Loaded before every test file, so tests never depend on a private .env secret
process.env.JWT_SECRET = "test-only-jwt-secret-0123456789abcdef";
