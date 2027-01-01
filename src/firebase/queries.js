// Every Firestore call lives here so the SDK can be loaded as its own chunk
// (see services/user-service.js) instead of blocking the first paint.
import {
  addDoc,
  collection,
  deleteField,
  doc,
  FieldPath,
  getDocsFromServer,
  limit,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

const USERS = "fit-track";

export const findUserByEmail = async (email) => {
  const snapshot = await getDocsFromServer(
    query(collection(db, USERS), where("EMAIL", "==", email), limit(1))
  );
  const match = snapshot.docs[0];
  return match ? { ...match.data(), id: match.id } : null;
};

export const createUser = (userData) => addDoc(collection(db, USERS), userData);

// FieldPath (not a dotted string) because split names may contain any character.
export const writeDetails = (userId, path, value) =>
  updateDoc(doc(db, USERS, userId), new FieldPath("DETAILS", ...path), value);

export const removeDetails = (userId, path) =>
  writeDetails(userId, path, deleteField());
