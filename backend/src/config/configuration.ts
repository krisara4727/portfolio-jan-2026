export default () => ({
  port: parseInt(process.env.PORT, 10) || 3001,
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  },
  email: {
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT, 10) || 587,
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO || "chivtekrishna.4727@gmail.com",
  },
  rateLimit: {
    ttl: parseInt(process.env.RATE_LIMIT_TTL, 10) || 60,
    max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 5,
  },
});
