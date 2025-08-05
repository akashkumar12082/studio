
'use client';

import * as React from "react";
import { useState, useEffect, useTransition } from "react";
import { 
    addSubject, getSubjects, deleteSubject, 
    addChapter, getChapters, deleteChapter, 
    addPdf,
    addVideo,
    getQuotes, addQuotes, deleteQuote, setActiveQuote,
    updateImportantMessage, getImportantMessage,
    type Chapter, type Quote, type ImportantMessage 
} from './actions';
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, PlusCircle, Trash2, BookOpen, Dumbbell, BrainCircuit, Youtube, FolderPlus, FileUp, Link, Upload, Quote as QuoteIcon, History, SpellCheck, UploadCloud, Video, Megaphone, Newspaper as NewspaperIcon, Calendar as CalendarIcon, FileText, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Subject {
  id: string;
  name: string;
}

const defaultMessage: ImportantMessage = { 
    id: 'current',
    active: true,
    type: 'text',
    title: 'Important Announcement', 
    content: 'The new test series for Tier 2 will begin next Monday. Prepare well!', 
    imageUrl: 'https://placehold.co/1200x300.png',
    imagePath: '',
};

export default function AdminPage() {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [chapters, setChapters] = useState<Chapter[]>([]);
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [importantMessage, setImportantMessage] = useState<ImportantMessage>(defaultMessage);

    const [isLoadingSubjects, setIsLoadingSubjects] = useState(true);
    const [isLoadingChapters, setIsLoadingChapters] = useState(true);
    const [isLoadingQuotes, setIsLoadingQuotes] = useState(true);
    const [isLoadingMessage, setIsLoadingMessage] = useState(true);

    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const subjectFormRef = React.useRef<HTMLFormElement>(null);
    const chapterFormRef = React.useRef<HTMLFormElement>(null);
    const pdfFormRef = React.useRef<HTMLFormElement>(null);
    const quoteFormRef = React.useRef<HTMLFormElement>(null);
    const messageFormRef = React.useRef<HTMLFormElement>(null);
    const videoUploadedFormRef = React.useRef<HTMLFormElement>(null);
    const videoYtSingleFormRef = React.useRef<HTMLFormElement>(null);
    const videoYtPlaylistFormRef = React.useRef<HTMLFormElement>(null);

    const fetchAllData = async () => {
        setIsLoadingSubjects(true);
        setIsLoadingChapters(true);
        setIsLoadingQuotes(true);
        setIsLoadingMessage(true);

        const subjectsData = getSubjects();
        const chaptersData = getChapters();
        const quotesData = getQuotes();
        const messageData = getImportantMessage();

        const [subjects, chapters, quotes, message] = await Promise.all([subjectsData, chaptersData, quotesData, messageData]);
        
        setSubjects(subjects);
        setChapters(chapters);
        setQuotes(quotes);
        if (message) {
            setImportantMessage(message);
        }

        setIsLoadingSubjects(false);
        setIsLoadingChapters(false);
        setIsLoadingQuotes(false);
        setIsLoadingMessage(false);
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    const handleAction = async (action: () => Promise<any>, successMessage: string, formToReset?: React.RefObject<HTMLFormElement>) => {
        startTransition(async () => {
            const result = await action();
            if (result?.error) {
                toast({ variant: 'destructive', title: 'Error', description: result.error });
            } else {
                toast({ title: 'Success', description: successMessage });
                if (formToReset !== messageFormRef) {
                    formToReset?.current?.reset();
                }
                await fetchAllData();
            }
        });
    }

    const handleAddSubject = (formData: FormData) => handleAction(() => addSubject(formData), 'Subject added successfully.', subjectFormRef);
    const handleDeleteSubject = (id: string) => {
        if (confirm('Are you sure? This may affect related chapters and other content.')) {
            handleAction(() => deleteSubject(id), 'Subject deleted successfully.');
        }
    }
    const handleAddChapter = (formData: FormData) => handleAction(() => addChapter(formData), 'Chapter added successfully.', chapterFormRef);
    const handleDeleteChapter = (id: string) => {
        if (confirm('Are you sure?')) {
            handleAction(() => deleteChapter(id), 'Chapter deleted successfully.');
        }
    }
    const handleAddPdf = (formData: FormData) => handleAction(() => addPdf(formData), 'PDF added successfully.', pdfFormRef);
    
    const handleAddVideoUploaded = (formData: FormData) => handleAction(() => addVideo(formData), 'Uploaded video added successfully.', videoUploadedFormRef);
    const handleAddVideoYtSingle = (formData: FormData) => handleAction(() => addVideo(formData), 'YouTube video added successfully.', videoYtSingleFormRef);
    const handleAddVideoYtPlaylist = (formData: FormData) => handleAction(() => addVideo(formData), 'YouTube playlist added successfully.', videoYtPlaylistFormRef);


    const handleAddQuotes = (formData: FormData) => handleAction(() => addQuotes(formData), 'Quotes added successfully.', quoteFormRef);
    const handleDeleteQuote = (id: string) => handleAction(() => deleteQuote(id), 'Quote deleted successfully.');
    const handleSetActiveQuote = (id: string) => handleAction(() => setActiveQuote(id), 'Active quote updated.');
    
    const handleUpdateMessage = (formData: FormData) => handleAction(() => updateImportantMessage(formData), 'Message updated successfully.', messageFormRef);

    const [pdfUploadType, setPdfUploadType] = useState<"file" | "url">("file");
    const [videoUploadType, setVideoUploadType] = useState<"file" | "url">("file");
    const [quizUploadType, setQuizUploadType] = useState<"file" | "url">("file");
    const [practiceUploadType, setPracticeUploadType] = useState<"file" | "url">("file");
    const [pyqUploadType, setPyqUploadType] = useState<"file" | "url">("file");
    const [vocabUploadType, setVocabUploadType] = useState<"file" | "url">("file");
    const [quoteUploadType, setQuoteUploadType] = useState<"text" | "file">("text");
    const [newspaperUploadType, setNewspaperUploadType] = useState<"file" | "url">("file");
    
    const [messageType, setMessageType] = useState<"text" | "image">("text");
    useEffect(() => {
        if (importantMessage) {
            setMessageType(importantMessage.type);
        }
    }, [importantMessage]);

    const [newspaperDate, setNewspaperDate] = useState<Date | undefined>(new Date());

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-md">
            <ShieldCheck className="h-6 w-6 text-primary" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
            <p className="text-muted-foreground">Manage all your app content from one place.</p>
        </div>
      </div>

      <Card>
        <Tabs defaultValue="subjects">
            <CardHeader>
                <TabsList className="grid w-full grid-cols-5 md:grid-cols-11">
                    <TabsTrigger value="messages">Messages</TabsTrigger>
                    <TabsTrigger value="subjects">Subjects</TabsTrigger>
                    <TabsTrigger value="chapters">Chapters</TabsTrigger>
                    <TabsTrigger value="quotes">Quotes</TabsTrigger>
                    <TabsTrigger value="pdfs">PDFs</TabsTrigger>
                    <TabsTrigger value="videos">Videos</TabsTrigger>
                    <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
                    <TabsTrigger value="practice">Practice</TabsTrigger>
                    <TabsTrigger value="pyqs">PYQs</TabsTrigger>
                    <TabsTrigger value="vocabulary">Vocabulary</TabsTrigger>
                    <TabsTrigger value="newspaper">Newspaper</TabsTrigger>
                </TabsList>
            </CardHeader>

            <TabsContent value="messages" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Important Message</CardTitle>
                        <CardDescription>Display an important message or announcement on the home page.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 md:w-1/2">
                        {isLoadingMessage ? (
                             <div className="flex justify-center items-center h-24">
                                <Loader2 className="h-6 w-6 animate-spin" />
                            </div>
                        ) : (
                        <form ref={messageFormRef} action={handleUpdateMessage} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="message-title">Message Title</Label>
                                <Input id="message-title" name="message-title" placeholder="e.g., Important Announcement" defaultValue={importantMessage.title} required/>
                            </div>

                            <RadioGroup name="message-type" value={messageType} onValueChange={(value: "text" | "image") => setMessageType(value)} className="grid grid-cols-2 gap-4">
                                <div>
                                    <RadioGroupItem value="text" id="text-option" className="peer sr-only" />
                                    <Label htmlFor="text-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        <QuoteIcon className="mb-2 h-6 w-6" />
                                        Text Message
                                    </Label>
                                </div>
                                <div>
                                    <RadioGroupItem value="image" id="image-option" className="peer sr-only" />
                                    <Label htmlFor="image-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        <Upload className="mb-2 h-6 w-6" />
                                        Image Upload
                                    </Label>
                                </div>
                            </RadioGroup>

                            {messageType === 'text' ? (
                                <div className="space-y-2">
                                    <Label htmlFor="message-content">Message Content</Label>
                                    <Textarea id="message-content" name="message-content" placeholder="Enter the message you want to display." defaultValue={importantMessage.content} rows={4}/>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Label htmlFor="message-image">Image File</Label>
                                    <Input id="message-image" name="message-image" type="file" accept="image/*" />
                                    <p className="text-sm text-muted-foreground">Recommended aspect ratio: 4:1. Current image will be replaced.</p>
                                    {importantMessage.imageUrl && <img src={importantMessage.imageUrl} alt="Current message" className="mt-2 rounded-md max-h-40"/>}
                                </div>
                            )}
                            
                            <div className="flex items-center space-x-2">
                                <Switch id="message-active" name="message-active" defaultChecked={importantMessage.active} />
                                <Label htmlFor="message-active">Show this message on the home page</Label>
                            </div>

                            <Button type="submit" className="w-full" disabled={isPending}>
                                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Megaphone className="mr-2 h-4 w-4" />}
                                Update Message
                            </Button>
                        </form>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="subjects" className="px-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Manage Subjects</CardTitle>
                            <CardDescription>View or remove existing subjects.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoadingSubjects ? (
                                <div className="flex justify-center items-center h-24">
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                </div>
                            ) : (
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Subject Name</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {subjects.map(sub => (
                                        <TableRow key={sub.id}>
                                            <TableCell className="font-medium">{sub.name}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" onClick={() => handleDeleteSubject(sub.id)} disabled={isPending}>
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                    <span className="sr-only">Delete</span>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Add New Subject</CardTitle>
                            <CardDescription>Add a new subject that will be available across all sections (PDFs, Quizzes, etc.).</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <form ref={subjectFormRef} action={handleAddSubject} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="subject-name">Subject Name</Label>
                                    <Input id="subject-name" name="subject-name" placeholder="e.g., General Science" required />
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                                    Add Subject
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>

            <TabsContent value="chapters" className="px-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Manage Chapters</CardTitle>
                            <CardDescription>View or remove chapters within a subject.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             {isLoadingChapters ? (
                                <div className="flex justify-center items-center h-24">
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                </div>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Chapter</TableHead>
                                            <TableHead>Subject</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {chapters.map(chapter => (
                                            <TableRow key={chapter.id}>
                                                <TableCell className="font-medium">{chapter.name}</TableCell>
                                                <TableCell>{chapter.subjectName}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" onClick={() => handleDeleteChapter(chapter.id)} disabled={isPending}>
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                        <span className="sr-only">Delete</span>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Add New Chapter</CardTitle>
                            <CardDescription>Add a new chapter to an existing subject.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form ref={chapterFormRef} action={handleAddChapter} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="chapter-subject">Subject</Label>
                                    <Select name="subject-id" required>
                                        <SelectTrigger id="chapter-subject">
                                            <SelectValue placeholder="Select a subject" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects.map(subject => (
                                                <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="chapter-name">Chapter Name</Label>
                                    <Input id="chapter-name" name="chapter-name" placeholder="e.g., Number System" required />
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FolderPlus className="mr-2 h-4 w-4" />}
                                    Add Chapter
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>

             <TabsContent value="quotes" className="px-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Manage Quotes</CardTitle>
                            <CardDescription>Set the active quote of the day or remove existing ones.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoadingQuotes ? (
                                <div className="flex justify-center items-center h-24">
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                </div>
                            ) : (
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Quote</TableHead>
                                        <TableHead className="w-[100px]">Active</TableHead>
                                        <TableHead className="text-right w-[80px]">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {quotes.map((quote) => (
                                        <TableRow key={quote.id}>
                                            <TableCell className="font-medium">"{quote.text}"</TableCell>
                                            <TableCell>
                                                <Switch 
                                                    checked={quote.active} 
                                                    onCheckedChange={() => handleSetActiveQuote(quote.id)}
                                                    disabled={isPending || quote.active}
                                                />
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" onClick={() => handleDeleteQuote(quote.id)} disabled={isPending}>
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                    <span className="sr-only">Delete</span>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Add New Quotes</CardTitle>
                            <CardDescription>Add multiple motivational quotes by writing them. File upload is not yet supported.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <form ref={quoteFormRef} action={handleAddQuotes} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="quote-text">Quotes</Label>
                                    <Textarea id="quote-text" name="quote-text" placeholder="The secret of getting ahead is getting started.&#10;The will to win, the desire to succeed..." rows={5} required/>
                                    <p className="text-sm text-muted-foreground">Enter one quote per line.</p>
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                                    Add Quotes
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>

            <TabsContent value="pdfs" className="px-6">
                <form ref={pdfFormRef} action={handleAddPdf}>
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New PDF</CardTitle>
                        <CardDescription>Upload a new PDF file or add a link to a specific chapter.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="pdf-subject">Subject</Label>
                            <Select name="pdf-subject" required>
                                <SelectTrigger id="pdf-subject">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subjects.map(subject => (
                                        <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="pdf-chapter">Chapter</Label>
                            <Select name="pdf-chapter" required>
                                <SelectTrigger id="pdf-chapter">
                                    <SelectValue placeholder="Select a chapter" />
                                </SelectTrigger>
                                <SelectContent>
                                     {chapters.map(chapter => (
                                        <SelectItem key={chapter.id} value={chapter.id}>{chapter.name} ({chapter.subjectName})</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="pdf-title">PDF Title</Label>
                            <Input id="pdf-title" name="pdf-title" placeholder="e.g., Advanced Algebra Formulas" required />
                        </div>

                        <RadioGroup name="pdf-upload-type" defaultValue="file" onValueChange={(value: "file" | "url") => setPdfUploadType(value)} className="grid grid-cols-2 gap-4">
                            <div>
                                <RadioGroupItem value="file" id="pdf-file-option" className="peer sr-only" />
                                <Label htmlFor="pdf-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Upload className="mb-2 h-6 w-6" />
                                    File Upload
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="url" id="pdf-url-option" className="peer sr-only" />
                                <Label htmlFor="pdf-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Link className="mb-2 h-6 w-6" />
                                    From URL
                                </Label>
                            </div>
                        </RadioGroup>

                        {pdfUploadType === 'file' ? (
                            <div className="space-y-2">
                                <Label htmlFor="pdf-file">File</Label>
                                <Input id="pdf-file" name="pdf-file" type="file" accept=".pdf" />
                            </div>
                        ) : (
                             <div className="space-y-2">
                                <Label htmlFor="pdf-url">PDF URL</Label>
                                <Input id="pdf-url" name="pdf-url" type="url" placeholder="https://example.com/file.pdf" />
                            </div>
                        )}
                        
                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                            Add PDF
                        </Button>
                    </CardContent>
                </Card>
                </form>
            </TabsContent>
            
             <TabsContent value="videos" className="m-0 px-6">
                <Tabs defaultValue="uploaded-lectures" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="uploaded-lectures"><UploadCloud className="mr-2 h-4 w-4"/>Uploaded Lectures</TabsTrigger>
                    <TabsTrigger value="youtube-videos"><Video className="mr-2 h-4 w-4"/>Single YouTube Videos</TabsTrigger>
                    <TabsTrigger value="youtube-playlists"><Youtube className="mr-2 h-4 w-4"/>YouTube Playlists</TabsTrigger>
                  </TabsList>
                  <TabsContent value="uploaded-lectures" className="mt-4">
                     <form ref={videoUploadedFormRef} action={handleAddVideoUploaded}>
                        <input type="hidden" name="video-type" value="uploaded" />
                         <Card>
                            <CardHeader>
                                <CardTitle>Add New Uploaded Lecture</CardTitle>
                                <CardDescription>Upload a new video lecture file or add a direct link.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 md:w-1/2">
                                <div className="space-y-2">
                                    <Label htmlFor="uploaded-video-subject">Subject</Label>
                                    <Select name="video-subject" required>
                                        <SelectTrigger id="uploaded-video-subject">
                                            <SelectValue placeholder="Select a subject" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects.map(subject => (
                                                <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="uploaded-video-chapter">Chapter</Label>
                                    <Select name="video-chapter" required>
                                        <SelectTrigger id="uploaded-video-chapter">
                                            <SelectValue placeholder="Select a chapter" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {chapters.map(chapter => (
                                                <SelectItem key={chapter.id} value={chapter.id}>{chapter.name} ({chapter.subjectName})</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="uploaded-video-title">Video Title</Label>
                                    <Input id="uploaded-video-title" name="video-title" placeholder="e.g., Introduction to Syllogism" required/>
                                </div>
                                
                                <RadioGroup name="upload-type" defaultValue="file" onValueChange={(value: "file" | "url") => setVideoUploadType(value)} className="grid grid-cols-2 gap-4">
                                    <div>
                                        <RadioGroupItem value="file" id="video-file-option" className="peer sr-only" />
                                        <Label htmlFor="video-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            <Upload className="mb-2 h-6 w-6" />
                                            File Upload
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="url" id="video-url-option" className="peer sr-only" />
                                        <Label htmlFor="video-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            <Link className="mb-2 h-6 w-6" />
                                            From URL
                                        </Label>
                                    </div>
                                </RadioGroup>

                                {videoUploadType === 'file' ? (
                                    <div className="space-y-2">
                                        <Label htmlFor="video-file">Video File</Label>
                                        <Input id="video-file" name="video-file" type="file" accept="video/*" />
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <Label htmlFor="video-url">Video URL</Label>
                                        <Input id="video-url" name="video-url" type="url" placeholder="https://example.com/video.mp4" />
                                    </div>
                                )}

                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                                    Add Video
                                </Button>
                            </CardContent>
                        </Card>
                     </form>
                  </TabsContent>
                  <TabsContent value="youtube-videos" className="mt-4">
                     <form ref={videoYtSingleFormRef} action={handleAddVideoYtSingle}>
                        <input type="hidden" name="video-type" value="youtube-single" />
                        <Card>
                            <CardHeader>
                                <CardTitle>Add Single YouTube Video</CardTitle>
                                <CardDescription>Add a link to a single YouTube video for a specific chapter.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 md:w-1/2">
                            <div className="space-y-2">
                                    <Label htmlFor="yt-single-subject">Subject</Label>
                                    <Select name="video-subject" required>
                                        <SelectTrigger id="yt-single-subject">
                                            <SelectValue placeholder="Select a subject" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects.map(subject => (
                                                <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-single-chapter">Chapter</Label>
                                    <Select name="video-chapter" required>
                                        <SelectTrigger id="yt-single-chapter">
                                            <SelectValue placeholder="Select a chapter" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {chapters.map(chapter => (
                                                <SelectItem key={chapter.id} value={chapter.id}>{chapter.name} ({chapter.subjectName})</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-single-title">Video Title</Label>
                                    <Input id="yt-single-title" name="video-title" placeholder="e.g., How to solve Syllogism questions" required/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-single-url">Video URL</Label>
                                    <Input id="yt-single-url" name="video-url" type="url" placeholder="https://youtube.com/watch?v=..." required/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-single-creator">Creator Name</Label>
                                    <Input id="yt-single-creator" name="video-creator" placeholder="e.g., SSC Masters" />
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                                    Add Single Video
                                </Button>
                            </CardContent>
                        </Card>
                     </form>
                  </TabsContent>
                  <TabsContent value="youtube-playlists" className="mt-4">
                     <form ref={videoYtPlaylistFormRef} action={handleAddVideoYtPlaylist}>
                        <input type="hidden" name="video-type" value="youtube-playlist" />
                        <Card>
                            <CardHeader>
                                <CardTitle>Add New YouTube Playlist</CardTitle>
                                <CardDescription>Add a link to a YouTube playlist for a specific chapter.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 md:w-1/2">
                            <div className="space-y-2">
                                    <Label htmlFor="yt-playlist-subject">Subject</Label>
                                    <Select name="video-subject" required>
                                        <SelectTrigger id="yt-playlist-subject">
                                            <SelectValue placeholder="Select a subject" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects.map(subject => (
                                                <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-playlist-chapter">Chapter</Label>
                                    <Select name="video-chapter" required>
                                        <SelectTrigger id="yt-playlist-chapter">
                                            <SelectValue placeholder="Select a chapter" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {chapters.map(chapter => (
                                                <SelectItem key={chapter.id} value={chapter.id}>{chapter.name} ({chapter.subjectName})</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-playlist-name">Playlist Name</Label>
                                    <Input id="yt-playlist-name" name="video-title" placeholder="e.g., Complete Maths for SSC" required/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-playlist-url">Playlist URL</Label>
                                    <Input id="yt-playlist-url" name="video-url" type="url" placeholder="https://youtube.com/playlist?list=..." required/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="yt-creator">Creator Name</Label>
                                    <Input id="yt-creator" name="video-creator" placeholder="e.g., Gagan Pratap" />
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                                    Add Playlist
                                </Button>
                            </CardContent>
                        </Card>
                     </form>
                  </TabsContent>
                </Tabs>
            </TabsContent>

            <TabsContent value="quizzes" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New Quiz from CSV</CardTitle>
                        <CardDescription>Upload a CSV file or add a link to create a new chapter-wise quiz.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="quiz-subject">Subject</Label>
                            <Select>
                                <SelectTrigger id="quiz-subject">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subjects.map(subject => (
                                        <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="quiz-chapter">Chapter</Label>
                            <Select>
                                <SelectTrigger id="quiz-chapter">
                                    <SelectValue placeholder="Select a chapter" />
                                </SelectTrigger>
                                <SelectContent>
                                     {chapters.map(chapter => (
                                        <SelectItem key={chapter.id} value={chapter.id}>{chapter.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quiz-title">Quiz Title</Label>
                            <Input id="quiz-title" placeholder="e.g., Algebra Practice Quiz 1" />
                        </div>
                        
                        <RadioGroup defaultValue="file" onValueChange={(value: "file" | "url") => setQuizUploadType(value)} className="grid grid-cols-2 gap-4">
                            <div>
                                <RadioGroupItem value="file" id="quiz-file-option" className="peer sr-only" />
                                <Label htmlFor="quiz-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Upload className="mb-2 h-6 w-6" />
                                    File Upload
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="url" id="quiz-url-option" className="peer sr-only" />
                                <Label htmlFor="quiz-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Link className="mb-2 h-6 w-6" />
                                    From URL
                                </Label>
                            </div>
                        </RadioGroup>

                        {quizUploadType === 'file' ? (
                            <div className="space-y-2">
                                <Label htmlFor="quiz-file">CSV File</Label>
                                <Input id="quiz-file" type="file" accept=".csv" />
                            </div>
                        ) : (
                             <div className="space-y-2">
                                <Label htmlFor="quiz-url">CSV URL</Label>
                                <Input id="quiz-url" type="url" placeholder="https://example.com/quiz.csv" />
                            </div>
                        )}

                        <Button className="w-full">
                            <FileUp className="mr-2 h-4 w-4" />
                            Add Quiz
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>

             <TabsContent value="practice" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New Practice Questions</CardTitle>
                        <CardDescription>Upload a CSV file or add a link for a practice set.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="practice-subject">Subject</Label>
                            <Select>
                                <SelectTrigger id="practice-subject">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subjects.map(subject => (
                                        <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="practice-chapter">Chapter</Label>
                            <Select>
                                <SelectTrigger id="practice-chapter">
                                    <SelectValue placeholder="Select a chapter" />
                                </SelectTrigger>
                                <SelectContent>
                                     {chapters.map(chapter => (
                                        <SelectItem key={chapter.id} value={chapter.id}>{chapter.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="practice-title">Practice Set Title</Label>
                            <Input id="practice-title" placeholder="e.g., Algebra Type 1 Practice" />
                        </div>
                        
                        <RadioGroup defaultValue="file" onValueChange={(value: "file" | "url") => setPracticeUploadType(value)} className="grid grid-cols-2 gap-4">
                            <div>
                                <RadioGroupItem value="file" id="practice-file-option" className="peer sr-only" />
                                <Label htmlFor="practice-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Upload className="mb-2 h-6 w-6" />
                                    File Upload
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="url" id="practice-url-option" className="peer sr-only" />
                                <Label htmlFor="practice-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Link className="mb-2 h-6 w-6" />
                                    From URL
                                </Label>
                            </div>
                        </RadioGroup>

                        {practiceUploadType === 'file' ? (
                            <div className="space-y-2">
                                <Label htmlFor="practice-file">CSV File</Label>
                                <Input id="practice-file" type="file" accept=".csv" />
                            </div>
                        ) : (
                             <div className="space-y-2">
                                <Label htmlFor="practice-url">CSV URL</Label>
                                <Input id="practice-url" type="url" placeholder="https://example.com/practice-questions.csv" />
                            </div>
                        )}

                        <Button className="w-full">
                            <FileUp className="mr-2 h-4 w-4" />
                            Add Practice Set
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="pyqs" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add Past Year Question Paper</CardTitle>
                        <CardDescription>Upload a full test for a specific year and exam tier.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="pyq-year">Year</Label>
                                <Input id="pyq-year" type="number" placeholder="e.g., 2023" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="pyq-tier">Exam Tier</Label>
                                <Select>
                                    <SelectTrigger id="pyq-tier">
                                        <SelectValue placeholder="Select Tier" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="tier1">Tier 1</SelectItem>
                                        <SelectItem value="tier2">Tier 2</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="pyq-set-name">Set Name / Paper Name</Label>
                            <Input id="pyq-set-name" placeholder="e.g., Tier 1 - Set 1" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="pyq-questions">No. of Questions</Label>
                                <Input id="pyq-questions" type="number" placeholder="e.g., 100" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="pyq-time">Time (in minutes)</Label>
                                <Input id="pyq-time" type="number" placeholder="e.g., 60" />
                            </div>
                        </div>
                        
                        <RadioGroup defaultValue="file" onValueChange={(value: "file" | "url") => setPyqUploadType(value)} className="grid grid-cols-2 gap-4 pt-2">
                            <div>
                                <RadioGroupItem value="file" id="pyq-file-option" className="peer sr-only" />
                                <Label htmlFor="pyq-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Upload className="mb-2 h-6 w-6" />
                                    File Upload
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="url" id="pyq-url-option" className="peer sr-only" />
                                <Label htmlFor="pyq-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Link className="mb-2 h-6 w-6" />
                                    From URL
                                </Label>
                            </div>
                        </RadioGroup>

                        {pyqUploadType === 'file' ? (
                            <div className="space-y-2">
                                <Label htmlFor="pyq-file">CSV File</Label>
                                <Input id="pyq-file" type="file" accept=".csv" />
                            </div>
                        ) : (
                             <div className="space-y-2">
                                <Label htmlFor="pyq-url">CSV URL</Label>
                                <Input id="pyq-url" type="url" placeholder="https://example.com/pyq-2023-tier1.csv" />
                            </div>
                        )}

                        <Button className="w-full">
                            <History className="mr-2 h-4 w-4" />
                            Add PYQ Test
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>

             <TabsContent value="vocabulary" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New Vocabulary</CardTitle>
                        <CardDescription>Upload a CSV or TXT file to a specific vocabulary section.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="vocab-section">Vocabulary Section</Label>
                            <Select>
                                <SelectTrigger id="vocab-section">
                                    <SelectValue placeholder="Select a section" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="daily-words">Daily Words</SelectItem>
                                    <SelectItem value="ows">One Word Substitutions</SelectItem>
                                    <SelectItem value="idioms">Idioms & Phrases</SelectItem>
                                    <SelectItem value="synonyms">Synonyms</SelectItem>
                                    <SelectItem value="antonyms">Antonyms</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <RadioGroup defaultValue="file" onValueChange={(value: "file" | "url") => setVocabUploadType(value)} className="grid grid-cols-2 gap-4 pt-2">
                            <div>
                                <RadioGroupItem value="file" id="vocab-file-option" className="peer sr-only" />
                                <Label htmlFor="vocab-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Upload className="mb-2 h-6 w-6" />
                                    File Upload
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="url" id="vocab-url-option" className="peer sr-only" />
                                <Label htmlFor="vocab-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Link className="mb-2 h-6 w-6" />
                                    From URL
                                </Label>
                            </div>
                        </RadioGroup>

                        {vocabUploadType === 'file' ? (
                            <div className="space-y-2">
                                <Label htmlFor="vocab-file">File (CSV or TXT)</Label>
                                <Input id="vocab-file" type="file" accept=".csv,.txt" />
                            </div>
                        ) : (
                             <div className="space-y-2">
                                <Label htmlFor="vocab-url">File URL (CSV or TXT)</Label>
                                <Input id="vocab-url" type="url" placeholder="https://example.com/vocab.csv" />
                            </div>
                        )}

                        <Button className="w-full">
                            <SpellCheck className="mr-2 h-4 w-4" />
                            Add Vocabulary
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="newspaper" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New Newspaper</CardTitle>
                        <CardDescription>Upload a new newspaper analysis PDF for a specific date.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="newspaper-name">Newspaper Name</Label>
                            <Input id="newspaper-name" placeholder="e.g., The Hindu - Analysis" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="newspaper-date">Publication Date</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                    id="newspaper-date"
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !newspaperDate && "text-muted-foreground"
                                    )}
                                    >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {newspaperDate ? format(newspaperDate, "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                    mode="single"
                                    selected={newspaperDate}
                                    onSelect={setNewspaperDate}
                                    initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        
                        <RadioGroup defaultValue="file" onValueChange={(value: "file" | "url") => setNewspaperUploadType(value)} className="grid grid-cols-2 gap-4 pt-2">
                            <div>
                                <RadioGroupItem value="file" id="newspaper-file-option" className="peer sr-only" />
                                <Label htmlFor="newspaper-file-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Upload className="mb-2 h-6 w-6" />
                                    File Upload
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="url" id="newspaper-url-option" className="peer sr-only" />
                                <Label htmlFor="newspaper-url-option" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    <Link className="mb-2 h-6 w-6" />
                                    From URL
                                </Label>
                            </div>
                        </RadioGroup>

                        {newspaperUploadType === 'file' ? (
                            <div className="space-y-2">
                                <Label htmlFor="newspaper-file">PDF File</Label>
                                <Input id="newspaper-file" type="file" accept=".pdf" />
                            </div>
                        ) : (
                             <div className="space-y-2">
                                <Label htmlFor="newspaper-url">PDF URL</Label>
                                <Input id="newspaper-url" type="url" placeholder="https://example.com/newspaper.pdf" />
                            </div>
                        )}

                        <Button className="w-full">
                            <NewspaperIcon className="mr-2 h-4 w-4" />
                            Add Newspaper
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>

        </Tabs>
      </Card>
    </div>
  );
}
