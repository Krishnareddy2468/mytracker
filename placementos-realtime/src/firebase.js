import { initializeApp } from 'firebase/app';
import { doc, getFirestore, onSnapshot, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

function hasFirebaseConfig() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

let db = null;

if (hasFirebaseConfig()) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export function isRealtimeEnabled() {
  return Boolean(db);
}

export function subscribeProgress(trackerId, callback) {
  if (!db || !trackerId) return () => {};
  const ref = doc(db, 'placementProgress', trackerId);
  return onSnapshot(ref, (snapshot) => {
    if (snapshot.exists()) callback(snapshot.data());
  });
}

export async function saveProgress(trackerId, payload) {
  if (!db || !trackerId) return;
  const ref = doc(db, 'placementProgress', trackerId);
  await setDoc(ref, payload, { merge: true });
}
