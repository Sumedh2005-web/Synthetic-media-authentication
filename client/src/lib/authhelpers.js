// example: client/src/lib/authHelpers.js
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "./firebaseConfig";

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user; // contains uid, displayName, email
}

export function signOutUser() {
  return signOut(auth);
}
