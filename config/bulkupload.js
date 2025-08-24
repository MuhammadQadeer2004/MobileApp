// config/bulkUpload.js

import { collection, doc, setDoc } from "firebase/firestore";
import { slots } from "../store/restaurants"; // <- slots yahan se import ho raha hai
import { db } from "./firebaseConfig";

const uploadData = async () => {
  try {
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const docRef = doc(collection(db, "slots"), `slots_${i + 1}`);
      await setDoc(docRef, slot); // upload to firestore
    }
    console.log("✅ Slot data uploaded successfully!");
  } catch (e) {
    console.log("❌ Error uploading slot data:", e.message);
  }
};

export default uploadData;
