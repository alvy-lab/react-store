
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../firebase";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuthState, setLoadingAuthState] = useState(true);

  // Register
  const register = (email, password, displayName) =>
    createUserWithEmailAndPassword(auth, email, password).then((res) => {
      // update profile displayName
      if (displayName) {
        updateProfile(res.user, { displayName }).catch(() => {});
      }
      return res;
    });

  // Login (email/password)
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // Logout
  const logout = () => signOut(auth);

  // Google Sign-In
  const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

  // GitHub Sign-In
  const signInWithGitHub = () => signInWithPopup(auth, githubProvider);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoadingAuthState(false);
    });
    return unsub;
  }, []);

  const value = {
    user,
    loadingAuthState,
    register,
    login,
    logout,
    signInWithGoogle,
    signInWithGitHub,
  };

  return (
    <AuthContext.Provider value={value}>
      {loadingAuthState ? <div>Loading auth...</div> : children}
    </AuthContext.Provider>
  );
}
