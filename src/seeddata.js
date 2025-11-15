// src/seedData.js
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

export async function seedData() {
  try {
    const kidsRef = collection(db, "kids");
    const choresRef = collection(db, "chores");

    // Add sample kids
    const lilyRef = await addDoc(kidsRef, {
      name: "Lily",
      avatar: "🌺",
      points: 0,
    });

    const nickyRef = await addDoc(kidsRef, {
      name: "Nicky",
      avatar: "🦦",
      points: 0,
    });

    // Add sample chores
    await addDoc(choresRef, {
      title: "Feed the dog",
      points: 2,
      assignedTo: lilyRef.id,
      completed: false,
    });

    await addDoc(choresRef, {
      title: "Clean room",
      points: 5,
      assignedTo: nickyRef.id,
      completed: false,
    });

    console.log("✅ Seed data added!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  }
}
