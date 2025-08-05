import { ShieldCheck, PlusCircle, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// This is placeholder data. In a real application, this would come from a database.
const subjects = [
    { 
        name: "Maths", 
        pdfs: [
            { title: "Algebra Formulas", size: "2.3 MB" },
            { title: "Geometry Theorems", size: "4.1 MB" },
            { title: "Trigonometry Basics", size: "1.8 MB" },
        ]
    },
    { 
        name: "Reasoning", 
        pdfs: [
            { title: "Syllogism Techniques", size: "3.5 MB" },
            { title: "Coding-Decoding Shortcuts", size: "2.1 MB" },
        ]
    },
    { 
        name: "English", 
        pdfs: [
            { title: "100 Most Common Idioms", size: "1.2 MB" },
            { title: "Grammar Rules Cheat Sheet", size: "5.4 MB" },
            { title: "Vocabulary for SSC CGL", size: "8.0 MB" },
        ]
    },
    { 
        name: "GK", 
        pdfs: [
            { title: "Indian History Timeline", size: "6.7 MB" },
            { title: "Polity Important Articles", size: "3.3 MB" },
        ]
    },
];

const allPdfs = subjects.flatMap(subject => 
    subject.pdfs.map(pdf => ({ ...pdf, subject: subject.name }))
);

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

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Manage PDF Library</CardTitle>
                    <CardDescription>View, add, or remove PDFs from the library.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead className="hidden sm:table-cell">Subject</TableHead>
                            <TableHead className="hidden sm:table-cell">File Size</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allPdfs.map(pdf => (
                                <TableRow key={pdf.title}>
                                    <TableCell className="font-medium">{pdf.title}</TableCell>
                                    <TableCell className="hidden sm:table-cell">{pdf.subject}</TableCell>
                                    <TableCell className="hidden sm:table-cell">{pdf.size}</TableCell>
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
        </div>
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Add New PDF</CardTitle>
                    <CardDescription>Upload a new file to the library.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="pdf-title">PDF Title</Label>
                        <Input id="pdf-title" placeholder="e.g., Advanced Algebra" />
                    </div>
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
                        <Label htmlFor="pdf-file">File</Label>
                        <Input id="pdf-file" type="file" />
                    </div>
                    <Button className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add PDF
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
