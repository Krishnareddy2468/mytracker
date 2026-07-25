import { initializeApp } from "firebase/app";
import { doc, getFirestore, onSnapshot, setDoc, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function hasFirebaseConfig(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

let db: Firestore | null = null;

if (typeof window !== "undefined" && hasFirebaseConfig()) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export function isRealtimeEnabled(): boolean {
  return Boolean(db);
}

export function subscribeProgress(trackerId: string, callback: (data: Record<string, unknown>) => void): () => void {
  if (!db || !trackerId) return () => {};
  const ref = doc(db, "placementProgress", trackerId);
  return onSnapshot(ref, (snapshot) => {
    if (snapshot.exists()) callback(snapshot.data());
  });
}

export async function saveProgress(trackerId: string, payload: Record<string, unknown>): Promise<void> {
  if (!db || !trackerId) return;
  const ref = doc(db, "placementProgress", trackerId);
  await setDoc(ref, payload, { merge: true });
}
