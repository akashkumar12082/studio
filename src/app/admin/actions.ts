
'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, deleteDoc, doc, query, where, getDoc, writeBatch, documentId } from 'firebase/firestore';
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

export interface Quote {
    id: string;
    text: string;
    active: boolean;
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
        const subjectDocRef = doc(db, 'subjects', chapterData.subjectId);
        const subjectDoc = await getDoc(subjectDocRef);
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
        // Note: We can't easily get the file size from a URL without downloading it first.
        // We will store size as 0 for URL-based PDFs.
        fileSize = 0;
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

export async function getQuotes(): Promise<Quote[]> {
  const quotesCol = collection(db, 'quotes');
  const quoteSnapshot = await getDocs(quotesCol);
  const quoteList = quoteSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Quote));
  return quoteList;
}

export async function getActiveQuote(): Promise<Quote | null> {
    const q = query(collection(db, "quotes"), where("active", "==", true));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        return null;
    }
    const doc = querySnapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Quote;
}

export async function addQuotes(formData: FormData) {
  const quotesText = formData.get('quote-text') as string;
  const quotes = quotesText.split('\n').map(q => q.trim()).filter(q => q !== '');

  if (quotes.length === 0) {
    return { error: 'No quotes provided.' };
  }

  try {
    const quotesCol = collection(db, 'quotes');
    const batch = writeBatch(db);
    quotes.forEach(quote => {
      const newQuoteRef = doc(quotesCol);
      batch.set(newQuoteRef, { text: quote, active: false });
    });
    await batch.commit();
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error adding quotes:', error);
    return { error: 'Failed to add quotes.' };
  }
}

export async function deleteQuote(quoteId: string) {
    if (!quoteId) {
        return { error: 'Invalid quote ID.' };
    }
    try {
        await deleteDoc(doc(db, 'quotes', quoteId));
        revalidatePath('/admin');
        revalidatePath('/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error deleting quote:', error);
        return { error: 'Failed to delete quote.' };
    }
}

export async function setActiveQuote(quoteId: string) {
    try {
        const quotesCol = collection(db, 'quotes');
        const batch = writeBatch(db);

        // First, find and deactivate the current active quote
        const activeQuery = query(quotesCol, where("active", "==", true));
        const activeSnapshot = await getDocs(activeQuery);
        activeSnapshot.forEach(doc => {
            batch.update(doc.ref, { active: false });
        });
        
        // Then, activate the new quote
        const newActiveRef = doc(db, 'quotes', quoteId);
        batch.update(newActiveRef, { active: true });

        await batch.commit();
        revalidatePath('/admin');
        revalidatePath('/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error setting active quote:', error);
        return { error: 'Failed to set active quote.' };
    }
}
