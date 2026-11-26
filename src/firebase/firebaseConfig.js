
import { initializeApp } from 'firebase/app';
import {
  initializeAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB9z4E3u2aq49WxGimKLnhyK_bkJIGeJCg",
  authDomain: "app-dev-459b0.firebaseapp.com",
  projectId: "app-dev-459b0",
  storageBucket: "app-dev-459b0.firebasestorage.app",
  messagingSenderId: "729318465956",
  appId: "1:729318465956:web:d253f8bf3521f420426131",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
