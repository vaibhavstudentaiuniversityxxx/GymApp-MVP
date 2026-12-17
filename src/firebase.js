import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyABHJtyIVFm5vsuO-eHbIYaxbNNzdGEL8Q',
  authDomain: 'gymapp-mvp-8c005.firebaseapp.com',
  projectId: 'gymapp-mvp-8c005',
  storageBucket: 'gymapp-mvp-8c005.firebasestorage.app',
  messagingSenderId: '877981356907',
  appId: '1:877981356907:web:87261aeb9261bc37b6f22e',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
