/**
 * firebase-config.js
 * Hotel Guest Management System
 * Firebase SDK configuration, Authentication & Cloud Firestore database operations.
 */

// Default / Active Firebase Configuration provided by user
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBlwmfA7x3r2LT5z3B_D8qQCyEeZFE9CFY",
  authDomain: "dbms-1-8f877.firebaseapp.com",
  projectId: "dbms-1-8f877",
  storageBucket: "dbms-1-8f877.firebasestorage.app",
  messagingSenderId: "433968761067",
  appId: "1:433968761067:android:02dd00e9d70687139cd6ae"
};

// Automatically ensure browser localStorage uses this exact configuration
if (typeof localStorage !== "undefined") {
  try {
    const currentSaved = localStorage.getItem("HOTEL_CUSTOM_FIREBASE_CONFIG");
    if (!currentSaved || JSON.parse(currentSaved).projectId !== "dbms-1-8f877") {
      localStorage.setItem("HOTEL_CUSTOM_FIREBASE_CONFIG", JSON.stringify(DEFAULT_FIREBASE_CONFIG));
    }
  } catch (e) {
    localStorage.setItem("HOTEL_CUSTOM_FIREBASE_CONFIG", JSON.stringify(DEFAULT_FIREBASE_CONFIG));
  }
}

// Check for user-saved custom Firebase config in LocalStorage
function getActiveFirebaseConfig() {
  const saved = localStorage.getItem("HOTEL_CUSTOM_FIREBASE_CONFIG");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.projectId === "dbms-1-8f877") {
        return parsed;
      }
    } catch (e) {
      console.warn("Could not parse saved Firebase config, using default", e);
    }
  }
  return DEFAULT_FIREBASE_CONFIG;
}

let firebaseApp = null;
let firebaseAuth = null;
let firestoreDb = null;
let isFirebaseConnected = false;

// Initialize Firebase
function initFirebase() {
  const config = getActiveFirebaseConfig();
  try {
    if (typeof firebase !== "undefined") {
      if (!firebase.apps.length) {
        firebaseApp = firebase.initializeApp(config);
      } else {
        firebaseApp = firebase.app();
      }
      firebaseAuth = firebase.auth();
      firestoreDb = firebase.firestore();
      isFirebaseConnected = true;
      console.log("%c[Firebase]%c Connected with project: " + config.projectId, "color: #d97706; font-weight: bold", "color: #10b981;");
    } else {
      console.warn("Firebase SDK script not loaded. Running in local simulated mode.");
    }
  } catch (error) {
    console.warn("Firebase initialization warning (running in hybrid/demo fallback mode):", error.message);
    isFirebaseConnected = false;
  }
}

// Ensure dummy data exists in Local fallback storage if Firestore is not active or initial run
function ensureLocalStoreInit() {
  const stored = localStorage.getItem("HOTEL_GUESTS_DATA");
  if (!stored) {
    if (typeof DUMMY_CUSTOMERS !== "undefined") {
      localStorage.setItem("HOTEL_GUESTS_DATA", JSON.stringify(DUMMY_CUSTOMERS));
    }
  }
}

// Initialize on script load
if (typeof window !== "undefined") {
  ensureLocalStoreInit();
}

/**
 * --- AUTHENTICATION SERVICES ---
 */

// Sign In with Email & Password
async function hotelLogin(email, password) {
  // If user used quick demo credentials
  if (email === "manager@grandazure.com" && password === "Admin@123") {
    const demoUser = {
      uid: "DEMO-ADMIN-01",
      email: "manager@grandazure.com",
      displayName: "Front Desk Manager",
      role: "admin"
    };
    localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(demoUser));
    return { success: true, user: demoUser, isDemo: true };
  }

  // Attempt Firebase Auth
  if (firebaseAuth) {
    try {
      const userCredential = await firebaseAuth.signInWithEmailAndPassword(email, password);
      const user = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName || email.split("@")[0],
        role: "staff"
      };
      localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(user));
      return { success: true, user, isDemo: false };
    } catch (err) {
      console.warn("Firebase Auth error:", err.code, err.message);
      // If project has demo API key or offline, allow demo sign-in
      if (err.code === "auth/invalid-api-key" || err.code === "auth/network-request-failed" || err.code === "auth/api-key-not-valid") {
        const fallbackUser = {
          uid: "USER-" + Date.now().toString(36),
          email: email,
          displayName: email.split("@")[0].toUpperCase(),
          role: "staff"
        };
        localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(fallbackUser));
        return { 
          success: true, 
          user: fallbackUser, 
          isDemo: true, 
          note: "Signed in via Local Session (Add real Firebase credentials in Settings to sync with Cloud Auth)." 
        };
      }
      return { success: false, error: err.message };
    }
  } else {
    // Local session fallback
    const fallbackUser = {
      uid: "USER-" + Date.now().toString(36),
      email: email,
      displayName: email.split("@")[0],
      role: "staff"
    };
    localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(fallbackUser));
    return { success: true, user: fallbackUser, isDemo: true };
  }
}

// Sign Up / Register new staff user
async function hotelRegister(name, email, password) {
  if (firebaseAuth) {
    try {
      const userCredential = await firebaseAuth.createUserWithEmailAndPassword(email, password);
      await userCredential.user.updateProfile({ displayName: name });
      const user = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: name,
        role: "staff"
      };
      localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(user));
      return { success: true, user, isDemo: false };
    } catch (err) {
      console.warn("Firebase Registration error:", err.code, err.message);
      if (err.code === "auth/invalid-api-key" || err.code === "auth/network-request-failed" || err.code === "auth/api-key-not-valid") {
        const fallbackUser = {
          uid: "USER-" + Date.now().toString(36),
          email: email,
          displayName: name,
          role: "staff"
        };
        localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(fallbackUser));
        return { 
          success: true, 
          user: fallbackUser, 
          isDemo: true,
          note: "Account created locally. Configure Firebase keys in settings to persist in Firebase Auth." 
        };
      }
      return { success: false, error: err.message };
    }
  } else {
    const fallbackUser = {
      uid: "USER-" + Date.now().toString(36),
      email: email,
      displayName: name,
      role: "staff"
    };
    localStorage.setItem("HOTEL_ACTIVE_USER", JSON.stringify(fallbackUser));
    return { success: true, user: fallbackUser, isDemo: true };
  }
}

// Sign Out
async function hotelLogout() {
  localStorage.removeItem("HOTEL_ACTIVE_USER");
  if (firebaseAuth) {
    try {
      await firebaseAuth.signOut();
    } catch (e) {
      console.log("Logged out locally");
    }
  }
  window.location.href = "login.html";
}

// Get Current User
function getCurrentHotelUser() {
  const stored = localStorage.getItem("HOTEL_ACTIVE_USER");
  return stored ? JSON.parse(stored) : null;
}

// Require Auth Guard (redirects to login if not authenticated)
function checkAuthGuard() {
  const user = getCurrentHotelUser();
  if (!user) {
    window.location.href = "login.html?notice=unauthorized";
    return false;
  }
  return true;
}

/**
 * --- CLOUD FIRESTORE CUSTOMER DATABASE SERVICES ---
 */

const FIRESTORE_COLLECTION = "guests data";
const FIRESTORE_ALT_COLLECTION = "customers";

// 1. Fetch All Customers
async function fetchAllCustomers() {
  let customers = [];
  let fromFirebase = false;

  if (firestoreDb) {
    try {
      let snapshot = await firestoreDb.collection(FIRESTORE_COLLECTION).get();
      if (snapshot.empty) {
        snapshot = await firestoreDb.collection(FIRESTORE_ALT_COLLECTION).get();
      }
      if (!snapshot.empty) {
        snapshot.forEach(doc => {
          customers.push({ id: doc.id, ...doc.data() });
        });
        fromFirebase = true;
      }
    } catch (err) {
      console.warn("Firestore fetch error, falling back to local cache:", err.message);
    }
  }

  // If Firebase was empty or unavailable, pull from LocalStorage
  if (customers.length === 0) {
    const local = localStorage.getItem("HOTEL_GUESTS_DATA");
    if (local) {
      try {
        customers = JSON.parse(local);
      } catch (e) {
        customers = [];
      }
    }
    // If still empty, use dummy data default
    if (customers.length === 0 && typeof DUMMY_CUSTOMERS !== "undefined") {
      customers = [...DUMMY_CUSTOMERS];
      localStorage.setItem("HOTEL_GUESTS_DATA", JSON.stringify(customers));
    }
  }

  return { customers, fromFirebase };
}

// 2. Add New Customer (From Application Form)
async function saveCustomerToFirebase(customerData) {
  const newGuest = {
    ...customerData,
    createdAt: new Date().toISOString()
  };

  let savedToFirebase = false;
  let cloudError = null;

  // Attempt write to Firestore
  if (firestoreDb) {
    try {
      // Save directly to the 'guests data' collection seen in user's Firebase console
      const docRef = await firestoreDb.collection(FIRESTORE_COLLECTION).add(newGuest);
      newGuest.id = docRef.id;
      
      // Also mirror to 'customers' so both collections are synced
      try {
        await firestoreDb.collection(FIRESTORE_ALT_COLLECTION).doc(docRef.id).set(newGuest);
      } catch (mirrorErr) {}

      savedToFirebase = true;
      console.log("%c[Firebase Firestore]%c Saved customer directly to Cloud Firestore: " + newGuest.id, "color: #10b981; font-weight: bold", "color: #0f172a;");
    } catch (err) {
      console.warn("Could not save to Firebase Firestore, saving to local store:", err.message);
      cloudError = err.message;
    }
  }

  // Always update local cache for instant UI rendering and offline resilience
  if (!newGuest.id) {
    newGuest.id = "GUEST-" + Math.floor(1000 + Math.random() * 9000);
  }

  const local = localStorage.getItem("HOTEL_GUESTS_DATA");
  let list = local ? JSON.parse(local) : [];
  list.unshift(newGuest); // add to beginning
  localStorage.setItem("HOTEL_GUESTS_DATA", JSON.stringify(list));

  return { success: true, customer: newGuest, savedToFirebase, cloudError };
}

// 3. Seed Predefined Dummy Customers into Firebase
async function seedDummyCustomersToFirebase() {
  if (typeof DUMMY_CUSTOMERS === "undefined") {
    return { success: false, message: "Dummy customer data not loaded" };
  }

  let firebaseSuccessCount = 0;
  let cloudError = null;

  if (firestoreDb) {
    try {
      const batch = firestoreDb.batch();
      for (const item of DUMMY_CUSTOMERS) {
        // Save to 'guests data' collection created by user
        const docRef1 = firestoreDb.collection(FIRESTORE_COLLECTION).doc(item.id);
        batch.set(docRef1, item, { merge: true });

        // Also save to 'customers' collection
        const docRef2 = firestoreDb.collection(FIRESTORE_ALT_COLLECTION).doc(item.id);
        batch.set(docRef2, item, { merge: true });

        firebaseSuccessCount++;
      }
      await batch.commit();
      console.log(`%c[Firebase Firestore]%c Successfully seeded ${firebaseSuccessCount} dummy records to Cloud Firestore.`, "color: #10b981; font-weight: bold", "color: #0f172a;");
    } catch (err) {
      console.warn("Firestore batch seed error:", err.message);
      cloudError = err.message;
    }
  }

  // Update LocalStorage cache
  localStorage.setItem("HOTEL_GUESTS_DATA", JSON.stringify(DUMMY_CUSTOMERS));

  return {
    success: true,
    totalCount: DUMMY_CUSTOMERS.length,
    firebaseCount: firebaseSuccessCount,
    syncedToCloud: firebaseSuccessCount > 0,
    cloudError: cloudError
  };
}

// 4. Delete Customer
async function deleteCustomerRecord(customerId) {
  if (firestoreDb) {
    try {
      await firestoreDb.collection(FIRESTORE_COLLECTION).doc(customerId).delete();
      await firestoreDb.collection(FIRESTORE_ALT_COLLECTION).doc(customerId).delete();
    } catch (e) {
      console.warn("Firestore delete failed:", e.message);
    }
  }

  // Remove from local cache
  const local = localStorage.getItem("HOTEL_GUESTS_DATA");
  if (local) {
    let list = JSON.parse(local);
    list = list.filter(item => item.id !== customerId);
    localStorage.setItem("HOTEL_GUESTS_DATA", JSON.stringify(list));
  }

  return { success: true };
}

// Initialize immediately when loaded in browser
if (typeof window !== "undefined") {
  initFirebase();
}
