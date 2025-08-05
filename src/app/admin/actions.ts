
'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, deleteDoc, doc, query, where, getDoc } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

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

export interface Pdf {
    id: string;
    title: string;
    subjectId: string;
    chapterId: string;
    url: string;
    size: number; // in bytes
}

export interface GroupedPdfs {
    [subjectName: string]: {
        [chapterName: string]: Pdf[];
    };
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

export async function addPdf(formData: FormData) {
    const title = formData.get('pdf-title') as string;
    const subjectId = formData.get('pdf-subject') as string;
    const chapterId = formData.get('pdf-chapter') as string;
    const uploadType = formData.get('pdf-upload-type') as 'file' | 'url';
    const file = formData.get('pdf-file') as File | null;
    const url = formData.get('pdf-url') as string | null;

    if (!title) return { error: "PDF Title is required." };
    if (!subjectId) return { error: "Subject is required." };
    if (!chapterId) return { error: "Chapter is required." };
    
    let downloadURL = '';
    let fileSize = 0;

    if (uploadType === 'file') {
        if (!file || file.size === 0) {
            return { error: "A file is required for file upload." };
        }
        try {
            const storageRef = ref(storage, `pdfs/${Date.now()}_${file.name}`);
            const snapshot = await uploadBytes(storageRef, file);
            downloadURL = await getDownloadURL(snapshot.ref);
            fileSize = snapshot.metadata.size;
        } catch (error) {
            console.error("Error uploading file to Firebase Storage:", error);
            return { error: "Failed to upload file." };
        }
    } else {
        if (!url) {
            return { error: "A URL is required for URL upload." };
        }
        downloadURL = url;
    }

    try {
        const pdfsCol = collection(db, 'pdfs');
        await addDoc(pdfsCol, {
            title,
            subjectId,
            chapterId,
            url: downloadURL,
            size: fileSize,
            createdAt: new Date(),
        });
        revalidatePath('/admin');
        revalidatePath('/dashboard/library');
        return { success: true };

    } catch (error) {
        console.error("Error adding PDF to Firestore:", error);
        return { error: "Failed to add PDF information to database." };
    }
}

export async function getPdfsGroupedBySubject(): Promise<GroupedPdfs> {
    const pdfsCol = collection(db, 'pdfs');
    const pdfSnapshot = await getDocs(pdfsCol);
    const pdfList = pdfSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pdf));

    const subjects = await getSubjects();
    const chapters = await getChapters();

    const subjectMap = new Map(subjects.map(s => [s.id, s.name]));
    const chapterMap = new Map(chapters.map(c => [c.id, c.name]));

    const groupedData: GroupedPdfs = {};

    for (const pdf of pdfList) {
        const subjectName = subjectMap.get(pdf.subjectId);
        const chapterName = chapterMap.get(pdf.chapterId);

        if (subjectName && chapterName) {
            if (!groupedData[subjectName]) {
                groupedData[subjectName] = {};
            }
            if (!groupedData[subjectName][chapterName]) {
                groupedData[subjectName][chapterName] = [];
            }
            groupedData[subjectName][chapterName].push(pdf);
        }
    }

    return groupedData;
}
