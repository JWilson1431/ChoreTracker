import { addDoc, collection, getDocs, doc, updateDoc, deleteDoc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

//Get all the kid documents in the kids collection
export async function getKids() {
  const kidsSnapshot = await getDocs(collection(db, "kids"));
  return kidsSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
}

//**Chores Section**//
//Get all chore documents from the collection
export async function getChores() {
  const choresSnapshot = await getDocs(collection(db, "chores"));
  return choresSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
}

//Add a chore document to the chores collection
export async function addChore(chore) {
  const docRef = await addDoc(collection(db, "chores"), chore);
  return { id: docRef.id, ...chore };
}

//Update a chore document in the chores collection
export async function updateChore(choreId, updatedFields) {
  const choreRef = doc(db, "chores", choreId);
  await updateDoc(choreRef, updatedFields);
  return { id: choreId, ...updatedFields };
}

//Delete a chore document from the chores collection
export async function deleteChore(choreId) {
  const choreRef = doc(db, "chores", choreId);
  await deleteDoc(choreRef);
}

//**Completions**//
//Add a completion document to the completions collection
export async function addCompletion(completion) {
  const docRef = await addDoc(collection(db, "completions"), completion);
  return { id: docRef.id, ...completion };
}

//Update a completion document in the completions collection
export async function updateCompletion(completionId, updatedFields) {
  const compRef = doc(db, "completions", completionId);
  await updateDoc(compRef, updatedFields);
  return { id: completionId, ...updatedFields };
}

//Parent PIN
//Get the parent pin
export async function getParentPin() {
  const pinDoc = doc(db, "settings", "parent");
  const snapshot = await getDoc(pinDoc);
  if (snapshot.exists()) {
    return snapshot.data().pin;
  } else {
    //If no document exists, create with default PIN
    await setDoc(pinDoc, { pin: "1234" });
    return "1234";
  }
}

//Update the parent pin
export async function updateParentPin(newPin) {
  const pinDoc = doc(db, "settings", "parent");
  await setDoc(pinDoc, { pin: newPin });
  return newPin;
}