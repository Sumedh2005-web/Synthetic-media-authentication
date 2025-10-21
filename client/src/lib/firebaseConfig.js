// client/src/lib/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB6VRx5jiDqGibKOTdTAIdihRwx4OAZXlw",
  authDomain: "deepfake-detection-66c55.firebaseapp.com",
  projectId: "deepfake-detection-66c55",
  storageBucket: "deepfake-detection-66c55.appspot.com",  // ✅ fixed
  messagingSenderId: "589326385731",
  appId: "1:589326385731:web:00e49d3f4941c88b9e4af6",
  measurementId: "G-KBZXDMKYEG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;
