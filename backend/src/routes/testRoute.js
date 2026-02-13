import express from "express";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    message: "✅ API Test Route Working Successfully",
  });
});

export default router;