// client/src/components/FeedbackList.jsx
import React, { useEffect, useState } from "react";
import { listenFeedbacks } from "../lib/feedbackservice";

export default function FeedbackList() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const unsubscribe = listenFeedbacks((data, error) => {
      if (error) setErr(error);
      else setItems(data);
    });
    return () => unsubscribe();
  }, []);

  if (err) return <div>Error loading feedbacks.</div>;
  if (!items.length) return <div>No feedback yet — be the first!</div>;

  return (
    <div>
      {items.map(f => (
        <div key={f.id} style={{ padding: 10, borderBottom: "1px solid #eee" }}>
          <div style={{ fontSize: 14, color: "#666" }}>
            {f.user?.name ?? f.user?.email ?? "Anonymous"} • {f.createdAt?.toDate ? f.createdAt.toDate().toLocaleString() : ""}
          </div>
          <div style={{ marginTop: 6 }}>{f.text}</div>
        </div>
      ))}
    </div>
  );
}
