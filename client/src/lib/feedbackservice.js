// client/src/lib/feedbackService.js
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  getDocs
} from "firebase/firestore";
import { db } from "./firebaseConfig";

const FEEDBACK_COLLECTION = "feedbacks";

// Submit feedback (optionally attach user info)
export async function submitFeedback({ text, user = null }) {
  if (!text || text.trim().length === 0) {
    throw new Error("Feedback text required");
  }

  const payload = {
    text: text.trim(),
    createdAt: serverTimestamp(),
  };

  if (user) {
    payload.user = {
      uid: user.uid,
      name: user.displayName ?? null,
      email: user.email ?? null,
    };
  }

  const docRef = await addDoc(collection(db, FEEDBACK_COLLECTION), payload);
  return docRef.id;
}

// Real-time listener: callback will receive array of feedback objects (ordered by createdAt desc)
export function listenFeedbacks(onUpdate) {
  const q = query(collection(db, FEEDBACK_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    onUpdate(items);
  }, (err) => {
    console.error("listenFeedbacks error:", err);
    onUpdate([], err);
  });
}

// One-time fetch (if you prefer)
export async function fetchFeedbacks() {
  const q = query(collection(db, FEEDBACK_COLLECTION), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
