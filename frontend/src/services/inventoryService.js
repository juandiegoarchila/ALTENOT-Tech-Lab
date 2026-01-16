import { db } from '../firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';

const COLLECTION_NAME = 'products';

const createTimestamp = () => Timestamp.now();

export const getProducts = async () => {
  const q = query(collection(db, COLLECTION_NAME), orderBy('nombre'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addProduct = async (product) => {
  const newProduct = {
    ...product,
    createdAt: createTimestamp(),
    updatedAt: createTimestamp()
  };
  const docRef = await addDoc(collection(db, COLLECTION_NAME), newProduct);
  return { id: docRef.id, ...newProduct };
};

export const updateProduct = async (id, product) => {
  const productRef = doc(db, COLLECTION_NAME, id);
  const updatedProduct = {
    ...product,
    updatedAt: createTimestamp()
  };
  await updateDoc(productRef, updatedProduct);
  return { id, ...updatedProduct };
};

export const deleteProduct = async (id) => {
  await deleteDoc(doc(db, COLLECTION_NAME, id));
    return id;
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    throw error;
  }
};
