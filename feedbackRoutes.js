const express = require("express");
const router = express.Router();

// Temporary storage (for demo)
let feedbackList = [];

// 📩 Submit feedback
router.post("/", (req, res) => {
  const { name, email, type, message } = req.body;

  if (!name || !type || !message) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const feedback = {
    id: Date.now(),
    name,
    email,
    type,
    message,
    date: new Date().toLocaleString()
  };

  feedbackList.push(feedback);

  res.status(201).json({
    message: "Feedback submitted successfully",
    data: feedback
  });
});

// 📄 Get all feedback (Admin)
router.get("/", (req, res) => {
  res.status(200).json(feedbackList);
});

// ❌ Delete feedback (Optional)
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  feedbackList = feedbackList.filter(item => item.id !== id);

  res.json({ message: "Feedback deleted" });
});

module.exports = router;