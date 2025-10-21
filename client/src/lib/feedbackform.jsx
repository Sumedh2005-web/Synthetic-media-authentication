// client/src/components/FeedbackForm.jsx
import React, { useState } from "react";
import { submitFeedback } from "../lib/feedbackservice";
import { auth } from "../lib/firebaseConfig";

export default function FeedbackForm({ currentUser = null, onSubmitted = null }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const maxLen = 1000;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!text.trim()) {
      setError("Please enter your feedback.");
      return;
    }
    if (text.trim().length > maxLen) {
      setError(`Feedback must be ≤ ${maxLen} characters.`);
      return;
    }

    setLoading(true);
    try {
      const id = await submitFeedback({ text, user: currentUser });
      setText("");
      if (onSubmitted) onSubmitted(id);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to submit feedback.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 640 }}>
      <label>
        Feedback
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          placeholder="Tell us what went well / what to improve..."
          disabled={loading}
          maxLength={maxLen}
          style={{ width: "100%", padding: 8 }}
        />
      </label>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <small>{text.length}/{maxLen}</small>
        <div>
          {error && <span style={{ color: "crimson", marginRight: 10 }}>{error}</span>}
          <button type="submit" disabled={loading}>
            {loading ? "Submitting…" : "Submit Feedback"}
          </button>
        </div>
      </div>
    </form>
  );
}
