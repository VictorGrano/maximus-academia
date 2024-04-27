import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAKeQLbuyGV2SHJ8cZUmE_vH-U2F21G7P4",
  authDomain: "academia-4b6bc.firebaseapp.com",
  projectId: "academia-4b6bc",
  storageBucket: "academia-4b6bc.appspot.com",
  messagingSenderId: "34929232397",
  appId: "1:34929232397:web:e963481813191e301e2344",
  measurementId: "G-S7JQFNNVJ6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);
export const storage = getStorage(app);