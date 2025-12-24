const Feedback = require("../models/feedbackModel");

// Submit feedback
exports.createFeedback = (req, res) => {
  const { name, email, type, message } = req.body;

  if (!name || !type || !message) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  Feedback.create({ name, email, type, message }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "Feedback submitted successfully",
      id: result.insertId
    });
  });
};

// Get all feedback
exports.getAllFeedback = (req, res) => {
  Feedback.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    res.json(results);
  });
};

// Delete feedback
exports.deleteFeedback = (req, res) => {
  const id = req.params.id;

  Feedback.deleteById(id, (err) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Feedback deleted successfully" });
  });
};
