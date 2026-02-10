// firebase-config.js - Firebase Configuration & Initialization

// Firebase configuration - YOUR ACTUAL CONFIG
const firebaseConfig = {
    apiKey: "AIzaSyDGv5MB_tnpeQHbRvePiAw8t4AtSsCdPCI",
    authDomain: "fitforge-app-d0205.firebaseapp.com",
    projectId: "fitforge-app-d0205",
    storageBucket: "fitforge-app-d0205.firebasestorage.app",
    messagingSenderId: "598642516060",
    appId: "1:598642516060:web:0870932bb4503dbc2c0699",
    measurementId: "G-QTHRH36VM3"
};

// Initialize Firebase (will be loaded from CDN)
let app;
let auth;
let db;

function initializeFirebase() {
    try {
        // Check if Firebase is loaded
        if (typeof firebase === 'undefined') {
            console.error('Firebase SDK not loaded. Make sure to include Firebase scripts in HTML.');
            return false;
        }

        // Initialize Firebase
        app = firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();

        // Enable offline persistence
        db.enablePersistence()
            .catch((err) => {
                if (err.code === 'failed-precondition') {
                    console.log('Multiple tabs open, persistence enabled in first tab only');
                } else if (err.code === 'unimplemented') {
                    console.log('Browser does not support offline persistence');
                }
            });

        console.log('✅ Firebase initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ Firebase initialization error:', error);
        return false;
    }
}

// Auth state observer
function onAuthStateChanged(callback) {
    return auth.onAuthStateChanged(callback);
}

// Get current user
function getCurrentUser() {
    return auth.currentUser;
}

// Sign in with email/password
async function signInWithEmail(email, password) {
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        return { success: true, user: userCredential.user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Register with email/password
async function registerWithEmail(email, password) {
    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        return { success: true, user: userCredential.user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Sign in with Google
async function signInWithGoogle() {
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);
        return { success: true, user: result.user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Sign out
async function signOut() {
    try {
        await auth.signOut();
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Export for use in other files
window.FirebaseConfig = {
    initialize: initializeFirebase,
    onAuthStateChanged,
    getCurrentUser,
    signInWithEmail,
    registerWithEmail,
    signInWithGoogle,
    signOut,
    getAuth: () => auth,
    getDb: () => db
};