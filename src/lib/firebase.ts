
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseApp, type FirebaseOptions } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase for client-side
function createFirebaseApp(config: FirebaseOptions): FirebaseApp {
    if (!getApps().length) {
        // Ensure all required config values are present before initializing
        if (config.apiKey && config.projectId) {
            const app = initializeApp(config);
            // Initialize Analytics if supported
            if (typeof window !== 'undefined') {
                isSupported().then(yes => {
                    if (yes) {
                        getAnalytics(app);
                    }
                });
            }
            return app;
        } else {
            // This should not happen if environment variables are set correctly
            throw new Error("Missing Firebase configuration values. Check your .env file.");
        }
    }
    return getApp();
}

const firebaseApp = createFirebaseApp(firebaseConfig);

export default firebaseApp;
