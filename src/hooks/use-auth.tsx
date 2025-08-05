
'use client';

import { useState, useEffect, createContext, useContext, type ReactNode } from 'react';
import { getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, type User, type Auth } from 'firebase/auth';
import firebaseApp from '@/lib/firebase';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // getAuth() must be called on the client-side
    const authInstance = getAuth(firebaseApp);

    const unsubscribe = onAuthStateChanged(authInstance, (user) => {
      setUser(user);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const authInstance = getAuth(firebaseApp);
    setLoading(true);
    const googleProvider = new GoogleAuthProvider();
    try {
      await signInWithPopup(authInstance, googleProvider);
      // onAuthStateChanged will handle the user state update and navigation
    } catch (error) {
      console.error("Error during Google sign-in:", error);
      // Let the caller handle UI feedback
      setLoading(false); // Stop loading on error
      throw error;
    }
  };

  const logout = async () => {
    const authInstance = getAuth(firebaseApp);
    setLoading(true);
    try {
      await signOut(authInstance);
      router.push('/login');
    } catch (error) {
       console.error("Error signing out:", error);
    } finally {
       // onAuthStateChanged will set user to null, and loading will be handled there.
       // setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
