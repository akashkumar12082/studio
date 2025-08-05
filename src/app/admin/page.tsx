import { ShieldCheck, PlusCircle, Trash2, BookOpen, Dumbbell, BrainCircuit, Youtube, FolderPlus, FileUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// This is placeholder data. In a real application, this would come from a database.
const subjects = [
    { name: "Maths" },
    { name: "Reasoning" },
    { name: "English" },
    { name: "GK" },
];

const chapters = {
    Maths: ["Algebra", "Geometry", "Trigonometry"],
    Reasoning: ["Syllogism", "Blood Relations", "Analogy"],
    English: ["Sentence Improvement", "Error Spotting", "Idioms & Phrases"],
    GK: ["History", "Polity", "Geography"],
};


export default function AdminPage() {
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
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                    <TabsTrigger value="subjects">Subjects</TabsTrigger>
                    <TabsTrigger value="chapters">Chapters</TabsTrigger>
                    <TabsTrigger value="pdfs">PDFs</TabsTrigger>
                    <TabsTrigger value="videos">Videos</TabsTrigger>
                    <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
                </TabsList>
            </CardHeader>

            <TabsContent value="subjects" className="px-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Manage Subjects</CardTitle>
                            <CardDescription>View or remove existing subjects.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Subject Name</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {subjects.map(sub => (
                                        <TableRow key={sub.name}>
                                            <TableCell className="font-medium">{sub.name}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon">
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                    <span className="sr-only">Delete</span>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Add New Subject</CardTitle>
                            <CardDescription>Add a new subject that will be available across all sections (PDFs, Quizzes, etc.).</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="subject-name">Subject Name</Label>
                                <Input id="subject-name" placeholder="e.g., General Science" />
                            </div>
                            <Button className="w-full">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add Subject
                            </Button>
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
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Chapter</TableHead>
                                        <TableHead>Subject</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {Object.entries(chapters).flatMap(([subject, chapterList]) => (
                                        chapterList.map(chapter => (
                                            <TableRow key={`${subject}-${chapter}`}>
                                                <TableCell className="font-medium">{chapter}</TableCell>
                                                <TableCell>{subject}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon">
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                        <span className="sr-only">Delete</span>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Add New Chapter</CardTitle>
                            <CardDescription>Add a new chapter to an existing subject.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="chapter-subject">Subject</Label>
                                <Select>
                                    <SelectTrigger id="chapter-subject">
                                        <SelectValue placeholder="Select a subject" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {subjects.map(subject => (
                                            <SelectItem key={subject.name} value={subject.name.toLowerCase()}>{subject.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="chapter-name">Chapter Name</Label>
                                <Input id="chapter-name" placeholder="e.g., Number System" />
                            </div>
                            <Button className="w-full">
                                <FolderPlus className="mr-2 h-4 w-4" />
                                Add Chapter
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>

            <TabsContent value="pdfs" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New PDF</CardTitle>
                        <CardDescription>Upload a new PDF file to a specific chapter.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="pdf-subject">Subject</Label>
                            <Select>
                                <SelectTrigger id="pdf-subject">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subjects.map(subject => (
                                        <SelectItem key={subject.name} value={subject.name.toLowerCase()}>{subject.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="pdf-chapter">Chapter</Label>
                            <Select>
                                <SelectTrigger id="pdf-chapter">
                                    <SelectValue placeholder="Select a chapter" />
                                </SelectTrigger>
                                <SelectContent>
                                     {Object.entries(chapters).flatMap(([subject, chapterList]) => (
                                        chapterList.map(chapter => (
                                            <SelectItem key={`${subject}-${chapter}`} value={chapter.toLowerCase()}>{chapter}</SelectItem>
                                        ))
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="pdf-title">PDF Title</Label>
                            <Input id="pdf-title" placeholder="e.g., Advanced Algebra Formulas" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="pdf-file">File</Label>
                            <Input id="pdf-file" type="file" />
                        </div>
                        <Button className="w-full">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add PDF
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>
            
            <TabsContent value="videos" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New Video</CardTitle>
                        <CardDescription>Upload a new video lecture to a specific chapter.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 md:w-1/2">
                        <div className="space-y-2">
                            <Label htmlFor="video-subject">Subject</Label>
                            <Select>
                                <SelectTrigger id="video-subject">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subjects.map(subject => (
                                        <SelectItem key={subject.name} value={subject.name.toLowerCase()}>{subject.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="video-chapter">Chapter</Label>
                            <Select>
                                <SelectTrigger id="video-chapter">
                                    <SelectValue placeholder="Select a chapter" />
                                </SelectTrigger>
                                <SelectContent>
                                     {Object.entries(chapters).flatMap(([subject, chapterList]) => (
                                        chapterList.map(chapter => (
                                            <SelectItem key={`${subject}-${chapter}`} value={chapter.toLowerCase()}>{chapter}</SelectItem>
                                        ))
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="video-title">Video Title</Label>
                            <Input id="video-title" placeholder="e.g., Introduction to Syllogism" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="video-file">Video File</Label>
                            <Input id="video-file" type="file" />
                        </div>
                        <Button className="w-full">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Video
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="quizzes" className="px-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Add New Quiz from CSV</CardTitle>
                        <CardDescription>Upload a CSV file with questions to create a new quiz.</CardDescription>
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
                                        <SelectItem key={subject.name} value={subject.name.toLowerCase()}>{subject.name}</SelectItem>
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
                                     {Object.entries(chapters).flatMap(([subject, chapterList]) => (
                                        chapterList.map(chapter => (
                                            <SelectItem key={`${subject}-${chapter}`} value={chapter.toLowerCase()}>{chapter}</SelectItem>
                                        ))
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quiz-title">Quiz Title</Label>
                            <Input id="quiz-title" placeholder="e.g., Algebra Practice Quiz 1" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quiz-file">CSV File</Label>
                            <Input id="quiz-file" type="file" accept=".csv" />
                        </div>
                        <Button className="w-full">
                            <FileUp className="mr-2 h-4 w-4" />
                            Add Quiz
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
