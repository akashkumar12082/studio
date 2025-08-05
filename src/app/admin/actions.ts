
'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, deleteDoc, doc, query, where, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Subject {
  id: string;
  name: string;
}

export interface Chapter {
    id: string;
    name: string;
    subjectId: string;
    subjectName?: string;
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

export async function getChapters(): Promise<Chapter[]> {
    const chaptersCol = collection(db, 'chapters');
    const chapterSnapshot = await getDocs(chaptersCol);
    const chapterList = await Promise.all(chapterSnapshot.docs.map(async (chapterDoc) => {
        const chapterData = chapterDoc.data();
        const subjectDoc = await getDoc(doc(db, 'subjects', chapterData.subjectId));
        const subjectName = subjectDoc.exists() ? subjectDoc.data().name : 'Unknown';
        return { 
            id: chapterDoc.id, 
            name: chapterData.name,
            subjectId: chapterData.subjectId,
            subjectName: subjectName
        } as Chapter;
    }));
    return chapterList;
}

export async function addChapter(formData: FormData) {
    const chapterName = formData.get('chapter-name') as string;
    const subjectId = formData.get('subject-id') as string;

    if (!chapterName || chapterName.trim() === '') {
        return { error: 'Chapter name cannot be empty.' };
    }
    if (!subjectId || subjectId.trim() === '') {
        return { error: 'You must select a subject.' };
    }

    try {
        const chaptersCol = collection(db, 'chapters');
        await addDoc(chaptersCol, {
            name: chapterName.trim(),
            subjectId: subjectId.trim(),
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error('Error adding chapter:', error);
        return { error: 'Failed to add chapter.' };
    }
}

export async function deleteChapter(chapterId: string) {
    if (!chapterId) {
        return { error: 'Invalid chapter ID.' };
    }

    try {
        await deleteDoc(doc(db, 'chapters', chapterId));
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error('Error deleting chapter:', error);
        return { error: 'Failed to delete chapter.' };
    }
}
