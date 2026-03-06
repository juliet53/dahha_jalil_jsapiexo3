import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 100,
  message: "Trop de requetes éffectuées essayez dans 1h :)",
});

export default limiter;
