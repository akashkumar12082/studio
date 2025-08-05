
'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Subject {
  id: string;
  name: string;
}

export async function getSubjects(): Promise<Subject[]> {
  const subjectsCol = collection(db, 'subjects');
  const subjectSnapshot = await getDocs(subjectsCol);
  const subjectList = subjectSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subject));
  return subjectList;
}

export async function addSubject(formData: FormData) {
  const subjectName = formData.get('subject-name') as string;
  if (!subjectName || subjectName.trim() === '') {
    return { error: 'Subject name cannot be empty.' };
  }

  try {
    const subjectsCol = collection(db, 'subjects');
    await addDoc(subjectsCol, {
      name: subjectName.trim(),
    });
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error adding subject:', error);
    return { error: 'Failed to add subject.' };
  }
}

export async function deleteSubject(subjectId: string) {
    if (!subjectId) {
        return { error: 'Invalid subject ID.' };
    }

    try {
        await deleteDoc(doc(db, 'subjects', subjectId));
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error('Error deleting subject:', error);
        return { error: 'Failed to delete subject.' };
    }
}
