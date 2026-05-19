import React, { createContext, useContext, useEffect, useState } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

interface FirebaseContextType {
  user: User | null;
  userData: any | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  db: any;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [db, setDb] = useState<any>(null);
  const [auth, setAuth] = useState<any>(null);

  useEffect(() => {
    const initFirebase = async () => {
      try {
        const configResp = await fetch('/firebase-applet-config.json');
        if (!configResp.ok) throw new Error('Firebase config not found');
        const firebaseConfig = await configResp.json();
        
        const app = initializeApp(firebaseConfig);
        const firestore = getFirestore(app);
        const firebaseAuth = getAuth(app);
        
        setDb(firestore);
        setAuth(firebaseAuth);

        const unsubscribe = onAuthStateChanged(firebaseAuth, async (currentUser) => {
          setUser(currentUser);
          if (currentUser) {
            const userDoc = await getDoc(doc(firestore, 'users', currentUser.uid));
            if (userDoc.exists()) {
              setUserData(userDoc.data());
            } else {
              // Default new user as student
              const newUserData = {
                uid: currentUser.uid,
                email: currentUser.email,
                displayName: currentUser.displayName,
                role: 'student',
                createdAt: new Date().toISOString(),
              };
              await setDoc(doc(firestore, 'users', currentUser.uid), newUserData);
              setUserData(newUserData);
            }
          } else {
            setUserData(null);
          }
          setLoading(false);
        });

        return () => unsubscribe();
      } catch (err) {
        console.error('Firebase initialization failed:', err);
        setLoading(false);
      }
    };

    initFirebase();
  }, []);

  const login = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <FirebaseContext.Provider value={{ user, userData, loading, login, logout, db }}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
