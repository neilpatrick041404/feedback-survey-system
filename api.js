const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/* ===============================
   FEEDBACK API
================================ */

// Submit feedback
export const submitFeedback = async (feedbackData) => {
  const response = await fetch(`${API_BASE_URL}/feedback`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(feedbackData)
  });

  if (!response.ok) {
    throw new Error("Failed to submit feedback");
  }

  return response.json();
};

// Get all feedback (Admin)
export const getAllFeedback = async () => {
  const response = await fetch(`${API_BASE_URL}/feedback`);

  if (!response.ok) {
    throw new Error("Failed to fetch feedback");
  }

  return response.json();
};

// Delete feedback (Admin)
export const deleteFeedback = async (id) => {
  const response = await fetch(`${API_BASE_URL}/feedback/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete feedback");
  }

  return response.json();
};
