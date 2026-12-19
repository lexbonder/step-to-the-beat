// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: 'AIzaSyBUmP-kC2AACxc3aROEX4Ppic0rwyot5CY',
    authDomain: 'step-to-the-beat.firebaseapp.com',
    databaseURL: 'https://step-to-the-beat.firebaseio.com',
    projectId: 'step-to-the-beat',
    storageBucket: 'step-to-the-beat.firebasestorage.app',
    messagingSenderId: '133779741034',
    appId: '1:133779741034:web:e38fb1fa6a51428b326d13',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
