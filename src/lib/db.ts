import { collection, addDoc, query, where, orderBy, onSnapshot, getDocs, limit } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { TranslationHistory } from '../types';

const TRANSLATIONS_COLLECTION = 'translations';

export const saveTranslation = async (translation: Omit<TranslationHistory, 'id' | 'timestamp'>) => {
  const user = auth.currentUser;
  if (!user) throw new Error('User must be signed in to save translations');

  const path = TRANSLATIONS_COLLECTION;
  try {
    const data = {
      ...translation,
      userId: user.uid,
      timestamp: new Date().toISOString(), // Using ISO string as per my type definition and rules
    };
    const docRef = await addDoc(collection(db, path), data);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
};

export const subscribeToHistory = (userId: string, callback: (history: TranslationHistory[]) => void) => {
  const path = TRANSLATIONS_COLLECTION;
  const q = query(
    collection(db, path),
    where('userId', '==', userId),
    orderBy('timestamp', 'desc'),
    limit(20)
  );

  return onSnapshot(q, (snapshot) => {
    const history = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as TranslationHistory[];
    callback(history);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
};
