
'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, deleteDoc, doc, query, where, getDoc, writeBatch, documentId, setDoc, Timestamp, orderBy } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { getDownloadURL, ref, uploadBytes, deleteObject } from 'firebase/storage';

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
    storagePath: string;
}

export interface Video {
    id: string;
    title: string;
    subjectId: string;
    chapterId: string;
    type: 'uploaded' | 'youtube-single' | 'youtube-playlist';
    url: string;
    storagePath?: string; // For uploaded files, to handle deletion
    creator?: string; // For YouTube videos
    createdAt: Date;
}

export interface PracticeSet {
    id: string;
    title: string;
    subjectId: string;
    chapterId: string;
    questions: Question[];
    createdAt: Date;
}

export interface Question {
    questionText: string;
    options: string[];
    correctAnswer: string;
    explanation?: string;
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

export interface ImportantMessage {
    id:string;
    title: string;
    type: 'text' | 'image';
    content: string;
    imageUrl: string;
    imagePath: string;
    active: boolean;
}

export interface Newspaper {
    id: string;
    name: string;
    date: Date;
    url: string;
    size: number;
    storagePath: string;
}

export type VocabularyType = 'daily-words' | 'ows' | 'idioms';

export interface VocabularyItem {
    id: string;
    type: VocabularyType;
    term: string; // word, idiom, or the term for OWS
    meaning: string; // mnemonic, substitute, or meaning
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
        // Here you might want to also delete related chapters, pdfs, videos etc.
        // For simplicity, we'll just delete the subject for now.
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
        let subjectName = 'Unknown';
        try {
            if (chapterData.subjectId) {
                const subjectDocRef = doc(db, 'subjects', chapterData.subjectId);
                const subjectDoc = await getDoc(subjectDocRef);
                subjectName = subjectDoc.exists() ? subjectDoc.data().name : 'Unknown';
            }
        } catch (e) {
            console.error("Could not fetch subject for chapter", chapterDoc.id, e);
        }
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
    let storagePath = '';

    if (uploadType === 'file') {
        if (!file || file.size === 0) {
            return { error: "A file is required for file upload." };
        }
        try {
            storagePath = `pdfs/${Date.now()}_${file.name}`;
            const storageRef = ref(storage, storagePath);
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
        fileSize = 0; // Cannot determine size from URL
    }

    try {
        const pdfsCol = collection(db, 'pdfs');
        await addDoc(pdfsCol, {
            title,
            subjectId,
            chapterId,
            url: downloadURL,
            size: fileSize,
            storagePath: storagePath || '',
            createdAt: new Date(),
        });
        revalidatePath('/admin');
        revalidatePath('/dashboard/library');
        return { success: true };

    } catch (error) {
        console.error("Error adding PDF to Firestore:", error);
        // If DB fails, delete the uploaded file to avoid orphaned files
        if (storagePath) {
            const fileRef = ref(storage, storagePath);
            await deleteObject(fileRef);
        }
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

export async function addVideo(formData: FormData) {
    const videoType = formData.get('video-type') as 'uploaded' | 'youtube-single' | 'youtube-playlist';
    const subjectId = formData.get('video-subject') as string;
    const chapterId = formData.get('video-chapter') as string;
    const title = formData.get('video-title') as string;
    
    if (!title) return { error: "Video Title is required." };
    if (!subjectId) return { error: "Subject is required." };
    if (!chapterId) return { error: "Chapter is required." };

    let videoUrl = '';
    let storagePath = '';
    let creator = '';

    if (videoType === 'uploaded') {
        const uploadType = formData.get('upload-type') as 'file' | 'url';
        if (uploadType === 'file') {
            const file = formData.get('video-file') as File | null;
            if (!file || file.size === 0) return { error: "A file is required for file upload." };
            try {
                storagePath = `videos/${Date.now()}_${file.name}`;
                const storageRef = ref(storage, storagePath);
                const snapshot = await uploadBytes(storageRef, file);
                videoUrl = await getDownloadURL(snapshot.ref);
            } catch (error) {
                console.error("Error uploading video file:", error);
                return { error: "Failed to upload video." };
            }
        } else {
            const url = formData.get('video-url') as string | null;
            if (!url) return { error: "A URL is required for URL upload." };
            videoUrl = url;
        }
    } else { // YouTube single or playlist
        const url = formData.get('video-url') as string | null;
        if (!url) return { error: "YouTube URL is required." };
        videoUrl = url;
        creator = formData.get('video-creator') as string || 'Unknown';
    }

    try {
        const videosCol = collection(db, 'videos');
        await addDoc(videosCol, {
            title,
            subjectId,
            chapterId,
            type: videoType,
            url: videoUrl,
            storagePath: storagePath || '',
            creator: creator || '',
            createdAt: new Date(),
        });
        revalidatePath('/admin');
        revalidatePath('/dashboard/videos');
        return { success: true, message: `Video '${title}' added successfully.` };
    } catch (error) {
        console.error("Error adding video to Firestore:", error);
        return { error: "Failed to add video to database." };
    }
}

export async function getVideos(): Promise<Video[]> {
    const videosCol = collection(db, 'videos');
    const videoSnapshot = await getDocs(videosCol);
    const videoList = videoSnapshot.docs.map(doc => {
        const data = doc.data();
        const createdAtTimestamp = data.createdAt as Timestamp;
        return { 
            id: doc.id,
            ...data,
            createdAt: createdAtTimestamp.toDate(),
        } as Video;
    });
    return videoList.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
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

        const activeQuery = query(quotesCol, where("active", "==", true));
        const activeSnapshot = await getDocs(activeQuery);
        activeSnapshot.forEach(doc => {
            batch.update(doc.ref, { active: false });
        });
        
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

export async function getImportantMessage(): Promise<ImportantMessage | null> {
    try {
        const messageDocRef = doc(db, 'importantMessages', 'current');
        const messageDoc = await getDoc(messageDocRef);
        if (messageDoc.exists()) {
            return { id: messageDoc.id, ...messageDoc.data() } as ImportantMessage;
        }
        return null;
    } catch (error) {
        console.error("Error fetching important message:", error);
        return null;
    }
}

export async function updateImportantMessage(formData: FormData) {
    const title = formData.get('message-title') as string;
    const type = formData.get('message-type') as 'text' | 'image';
    const content = formData.get('message-content') as string;
    const imageFile = formData.get('message-image') as File | null;
    const active = formData.get('message-active') === 'on';

    if (!title) return { error: "Message title is required." };
    
    try {
        const messageDocRef = doc(db, 'importantMessages', 'current');
        const currentMessage = await getImportantMessage();
        
        let imageUrl = currentMessage?.imageUrl || '';
        let imagePath = currentMessage?.imagePath || '';

        if (type === 'image' && imageFile && imageFile.size > 0) {
            if (imagePath) {
                const oldImageRef = ref(storage, imagePath);
                try {
                    await deleteObject(oldImageRef);
                } catch (e) {
                    console.warn("Could not delete old message image, it might not exist.", e);
                }
            }

            const newImagePath = `messages/${Date.now()}_${imageFile.name}`;
            const storageRef = ref(storage, newImagePath);
            const snapshot = await uploadBytes(storageRef, imageFile);
            imageUrl = await getDownloadURL(snapshot.ref);
            imagePath = newImagePath;
        }

        const messageData = {
            title,
            type,
            content: type === 'text' ? content : '',
            imageUrl: type === 'image' ? imageUrl : '',
            imagePath: type === 'image' ? imagePath : '',
            active
        };

        await setDoc(messageDocRef, messageData);

        revalidatePath('/admin');
        revalidatePath('/dashboard');
        return { success: true };

    } catch (error) {
        console.error("Error updating important message:", error);
        return { error: "Failed to update important message." };
    }
}

// Function to parse CSV and return array of Question objects
async function parseCsvToQuestions(file: File): Promise<Question[]> {
    const text = await file.text();
    const rows = text.split('\n').slice(1); // Skip header row
    const questions: Question[] = [];

    for (const row of rows) {
        if (!row.trim()) continue;
        const [questionText, ...optionsAndAnswer] = row.split(',');
        const correctAnswer = optionsAndAnswer.pop()?.trim() || '';
        const options = optionsAndAnswer.map(o => o.trim());
        
        questions.push({
            questionText: questionText.trim(),
            options,
            correctAnswer
        });
    }
    return questions;
}

export async function addPracticeSet(formData: FormData) {
    const title = formData.get('practice-title') as string;
    const subjectId = formData.get('practice-subject') as string;
    const chapterId = formData.get('practice-chapter') as string;
    const file = formData.get('practice-file') as File | null;

    if (!title) return { error: "Practice Set Title is required." };
    if (!subjectId) return { error: "Subject is required." };
    if (!chapterId) return { error: "Chapter is required." };
    if (!file || file.size === 0) return { error: "A CSV file is required." };
    if (file.type !== 'text/csv') return { error: "Invalid file type. Please upload a CSV." };
    
    try {
        const questions = await parseCsvToQuestions(file);
        
        if (questions.length === 0) {
            return { error: "CSV file is empty or invalid." };
        }

        const practiceSetsCol = collection(db, 'practiceSets');
        await addDoc(practiceSetsCol, {
            title,
            subjectId,
            chapterId,
            questions, // Store questions directly in the document
            createdAt: new Date(),
        });

        revalidatePath('/admin');
        revalidatePath('/dashboard/practice');
        return { success: true, message: `Practice set '${title}' added successfully.` };

    } catch (error) {
        console.error("Error adding practice set:", error);
        return { error: "Failed to add practice set." };
    }
}


export async function getPracticeSets() {
    const practiceSetsCol = collection(db, 'practiceSets');
    const practiceSetSnapshot = await getDocs(practiceSetsCol);
    const practiceSetList = practiceSetSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PracticeSet));
    
    const subjects = await getSubjects();
    const chapters = await getChapters();

    const subjectMap = new Map(subjects.map(s => [s.id, s.name]));
    const chapterMap = new Map(chapters.map(c => [c.id, c.name]));

    const groupedData: Record<string, Record<string, Omit<PracticeSet, 'questions' | 'createdAt'>[]>> = {};

    for (const set of practiceSetList) {
        const subjectName = subjectMap.get(set.subjectId);
        const chapterName = chapterMap.get(set.chapterId);

        if (subjectName && chapterName) {
            if (!groupedData[subjectName]) {
                groupedData[subjectName] = {};
            }
            if (!groupedData[subjectName][chapterName]) {
                groupedData[subjectName][chapterName] = [];
            }
            // Exclude questions array from the main list view for performance
            const { questions, createdAt, ...setData } = set;
            groupedData[subjectName][chapterName].push(setData);
        }
    }

    return groupedData;
}

export async function getPracticeSetQuestions(id: string): Promise<PracticeSet | null> {
    if (!id) return null;
    try {
        const docRef = doc(db, 'practiceSets', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            const createdAtTimestamp = data.createdAt as Timestamp;
            return {
                id: docSnap.id,
                ...data,
                createdAt: createdAtTimestamp.toDate(),
            } as PracticeSet;
        } else {
            console.log("No such document!");
            return null;
        }
    } catch (error) {
        console.error("Error getting practice set:", error);
        return null;
    }
}

export async function addNewspaper(formData: FormData) {
    const name = formData.get('newspaper-name') as string;
    const dateStr = formData.get('newspaper-date') as string;
    const file = formData.get('newspaper-file') as File | null;

    if (!name) return { error: "Newspaper name is required." };
    if (!dateStr) return { error: "Publication date is required." };
    if (!file || file.size === 0) return { error: "A PDF file is required." };

    let downloadURL = '';
    let fileSize = 0;
    let storagePath = '';

    try {
        storagePath = `newspapers/${Date.now()}_${file.name}`;
        const storageRef = ref(storage, storagePath);
        const snapshot = await uploadBytes(storageRef, file);
        downloadURL = await getDownloadURL(snapshot.ref);
        fileSize = snapshot.metadata.size;
    } catch (error) {
        console.error("Error uploading newspaper to Firebase Storage:", error);
        return { error: "Failed to upload file." };
    }

    try {
        const newspapersCol = collection(db, 'newspapers');
        await addDoc(newspapersCol, {
            name,
            date: new Date(dateStr),
            url: downloadURL,
            size: fileSize,
            storagePath,
        });
        revalidatePath('/admin');
        revalidatePath('/dashboard/newspaper');
        return { success: true };
    } catch (error) {
        console.error("Error adding newspaper to Firestore:", error);
        if (storagePath) {
            const fileRef = ref(storage, storagePath);
            await deleteObject(fileRef);
        }
        return { error: "Failed to add newspaper to database." };
    }
}


export async function getNewspapers(): Promise<Newspaper[]> {
    const newspapersCol = collection(db, 'newspapers');
    const q = query(newspapersCol, orderBy("date", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
        const data = doc.data();
        const dateTimestamp = data.date as Timestamp;
        return {
            id: doc.id,
            ...data,
            date: dateTimestamp.toDate(),
        } as Newspaper;
    });
}

async function parseVocabularyCsv(file: File): Promise<Omit<VocabularyItem, 'id' | 'type'>[]> {
    const text = await file.text();
    const rows = text.split('\n').slice(1); // Skip header
    const items: Omit<VocabularyItem, 'id' | 'type'>[] = [];

    for (const row of rows) {
        if (!row.trim()) continue;
        const [term, meaning] = row.split(',').map(s => s.trim());
        if (term && meaning) {
            items.push({ term, meaning });
        }
    }
    return items;
}

export async function addVocabulary(formData: FormData) {
    const type = formData.get('vocab-section') as VocabularyType;
    const file = formData.get('vocab-file') as File | null;

    if (!type) return { error: "Vocabulary section is required." };
    if (!file || file.size === 0) return { error: "A CSV file is required." };
    if (file.type !== 'text/csv') return { error: "Invalid file type. Please upload a CSV." };

    try {
        const items = await parseVocabularyCsv(file);
        if (items.length === 0) {
            return { error: "CSV file is empty or invalid. It needs 'term,meaning' columns." };
        }

        const vocabCol = collection(db, 'vocabulary');
        const batch = writeBatch(db);
        items.forEach(item => {
            const newDocRef = doc(vocabCol);
            batch.set(newDocRef, { ...item, type });
        });
        await batch.commit();

        revalidatePath('/admin');
        revalidatePath('/dashboard/vocabulary');
        return { success: true, message: `${items.length} vocabulary items added to '${type}'.` };
    } catch (error) {
        console.error("Error adding vocabulary:", error);
        return { error: "Failed to process and add vocabulary." };
    }
}

export async function getVocabulary(): Promise<Record<VocabularyType, VocabularyItem[]>> {
    const vocabCol = collection(db, 'vocabulary');
    const snapshot = await getDocs(vocabCol);
    const allItems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VocabularyItem));
    
    const grouped: Record<VocabularyType, VocabularyItem[]> = {
        'daily-words': [],
        'ows': [],
        'idioms': [],
    };

    allItems.forEach(item => {
        if (grouped[item.type]) {
            grouped[item.type].push(item);
        }
    });

    return grouped;
}
    

    
