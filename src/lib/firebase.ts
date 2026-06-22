import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  getDocFromServer 
} from 'firebase/firestore';
import { Vehicle } from '../types';

const firebaseConfig = {
  projectId: "hidef-transit-9dzmz",
  appId: "1:733258002788:web:60ea5649be88a7ef07ca71",
  apiKey: "AIzaSyAWI1dUIPB6z_iL6QeMllCGUzK0NckMJ2Q",
  authDomain: "hidef-transit-9dzmz.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-042511a0-be2c-42d6-bc9e-dcf376e2816f",
  storageBucket: "hidef-transit-9dzmz.firebasestorage.app",
  messagingSenderId: "733258002788"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with the specific databaseId configured using the standard 2-argument signature
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');

// Validate Connection to Firestore as per Firebase Integration Skill guidelines
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration: client is offline.");
    } else {
      console.log("Firebase connection active.");
    }
  }
}
testConnection();

const VEHICLES_COLLECTION = 'vehicles';

/**
 * Fetch all vehicles from the Firebase Firestore collection.
 */
export async function getVehicles(): Promise<Vehicle[]> {
  try {
    const colRef = collection(db, VEHICLES_COLLECTION);
    const snapshot = await getDocs(colRef);
    const list: Vehicle[] = [];
    snapshot.forEach((docSnap) => {
      list.push({ ...docSnap.data() } as Vehicle);
    });
    return list;
  } catch (err) {
    console.error("Error fetching vehicles from Firestore:", err);
    throw err;
  }
}

/**
 * Save or update a vehicle listing in Firestore.
 */
export async function saveVehicle(vehicle: Vehicle): Promise<void> {
  try {
    const docRef = doc(db, VEHICLES_COLLECTION, vehicle.id);
    await setDoc(docRef, vehicle);
  } catch (err) {
    console.error("Error saving vehicle to Firestore:", err);
    throw err;
  }
}

/**
 * Update specifically specified fields of a vehicle.
 */
export async function updateVehicleFields(id: string, fields: Partial<Vehicle>): Promise<void> {
  try {
    const docRef = doc(db, VEHICLES_COLLECTION, id);
    await updateDoc(docRef, fields);
  } catch (err) {
    console.error("Error updating vehicle fields in Firestore:", err);
    throw err;
  }
}

/**
 * Remove a vehicle listing from Firestore.
 */
export async function deleteVehicle(id: string): Promise<void> {
  try {
    const docRef = doc(db, VEHICLES_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (err) {
    console.error("Error deleting vehicle from Firestore:", err);
    throw err;
  }
}
