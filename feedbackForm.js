"use client";

import { useState } from "react";
import { submitFeedback } from "@/services/api";

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitFeedback(formData);
    alert("Feedback submitted!");
    setFormData({ name: "", email: "", type: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <select name="type" onChange={handleChange} required>
        <option value="">Select Type</option>
        <option>Suggestion</option>
        <option>Complaint</option>
        <option>Review</option>
      </select>
      <textarea name="message" placeholder="Message" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}
