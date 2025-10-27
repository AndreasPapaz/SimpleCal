import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User,
  signInWithEmailAndPassword as firebaseSignIn, 
  createUserWithEmailAndPassword as firebaseSignUp, 
  signOut as firebaseSignOut,
  onAuthStateChanged as firebaseOnAuthStateChanged
} from 'firebase/auth';
import { auth } from '../config/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isSubscribed: boolean;
  setIsSubscribed: (subscribed: boolean) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => {},
  signUp: async () => {},
  logout: async () => {},
  isSubscribed: false,
  setIsSubscribed: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // If auth is not initialized, skip auth and treat as no user
    if (!auth) {
      setUser(null);
      setLoading(false);
      return;
    }

    let unsubscribe: (() => void) | undefined;
    
    try {
      unsubscribe = firebaseOnAuthStateChanged(auth, (user) => {
        setUser(user);
        setLoading(false);
        
        // Check subscription status when user logs in
        if (user) {
          // TODO: Check actual subscription status from your payment provider
          // For now, we'll set it to false
          setIsSubscribed(false);
        } else {
          setIsSubscribed(false);
        }
      });
    } catch (error) {
      console.error('Error setting up auth state listener:', error);
      setLoading(false);
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!auth) {
      throw new Error('Firebase is not initialized');
    }
    try {
      await firebaseSignIn(auth, email, password);
    } catch (error: any) {
      throw new Error(error.message);
    }
  };

  const signUp = async (email: string, password: string) => {
    if (!auth) {
      throw new Error('Firebase is not initialized');
    }
    try {
      await firebaseSignUp(auth, email, password);
    } catch (error: any) {
      throw new Error(error.message);
    }
  };

  const logout = async () => {
    if (!auth) {
      setIsSubscribed(false);
      return;
    }
    try {
      await firebaseSignOut(auth);
      setIsSubscribed(false);
    } catch (error: any) {
      throw new Error(error.message);
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    logout,
    isSubscribed,
    setIsSubscribed,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
