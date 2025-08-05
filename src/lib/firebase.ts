
import { initializeApp, getApps, getApp, type FirebaseApp, type FirebaseOptions } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyCiF-2ixflAEd_Zttv3Obm49WUtu-qqrhI",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "ssc-masters-8ck1n.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "ssc-masters-8ck1n",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "ssc-masters-8ck1n.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "447546084266",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:447546084266:web:f5099424bc01faf6e039d3",
};

function createFirebaseApp(config: FirebaseOptions): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }
  
  const app = initializeApp(config);

  if (typeof window !== 'undefined') {
    isSupported().then(yes => {
      if (yes) {
        getAnalytics(app);
      }
    });
  }
  
  return app;
}

const firebaseApp = createFirebaseApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const storage = getStorage(firebaseApp);


export { firebaseApp, db, storage };
