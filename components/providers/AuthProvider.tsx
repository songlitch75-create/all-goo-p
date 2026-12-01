'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { auth, googleAuthProvider, testConnection } from '@/lib/firebase/client';
import {
  isUserInAdminsCollection,
  syncUserProfile,
} from '@/lib/services/firestore-service';
import type { UserProfile, UserRole } from '@/types/agency';

const BOOTSTRAPPED_ADMIN_EMAIL = 'songlitch75@gmail.com';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  role: UserRole | null;
  loading: boolean;
  authError: string | null;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthError(null);

      if (!firebaseUser) {
        setProfile(null);
        setRole(null);
        setLoading(false);
        return;
      }

      try {
        const email = firebaseUser.email || '';
        const isBootstrappedAdmin =
          firebaseUser.emailVerified && email === BOOTSTRAPPED_ADMIN_EMAIL;
        const inAdminsCol = await isUserInAdminsCollection(firebaseUser.uid);
        const resolvedAdmin = isBootstrappedAdmin || inAdminsCol;

        const synced = await syncUserProfile({
          uid: firebaseUser.uid,
          email,
          displayName: firebaseUser.displayName || email.split('@')[0] || 'Client',
          isBootstrappedAdmin: resolvedAdmin,
        });

        setProfile(synced);
        setRole(resolvedAdmin ? 'admin' : synced.role || 'client');
      } catch (error) {
        console.error('Failed to sync profile:', error);
        setRole(
          firebaseUser.emailVerified &&
            firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL
            ? 'admin'
            : 'client'
        );
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Sign-in could not be completed.';
      setAuthError(msg);
    }
  };

  const signOut = async () => {
    setAuthError(null);
    await firebaseSignOut(auth);
  };

  const getIdToken = async () => {
    if (!auth.currentUser) return null;
    return auth.currentUser.getIdToken();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role,
        loading,
        authError,
        isAdmin: role === 'admin' || role === 'staff',
        signInWithGoogle,
        signOut,
        getIdToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
