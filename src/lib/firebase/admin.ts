import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// ID token verification uses Google's public certificates; no service account
// or Firebase private key is shipped to the browser.
export function getAdminAuth() {
  const app = getApps().find((candidate) => candidate.name === 'vitalcare-server') ||
    initializeApp({ projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'event-566f6' }, 'vitalcare-server');
  return getAuth(app);
}
