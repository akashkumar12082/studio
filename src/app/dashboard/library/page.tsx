import { Library, FileText, Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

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
]

export default function PdfLibraryPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-green-100 dark:bg-green-900/50 p-2 rounded-md">
            <Library className="h-6 w-6 text-green-600 dark:text-green-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">PDF Library</h1>
            <p className="text-muted-foreground">Your centralized hub for all study materials.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="Maths">
            <div className="p-4 border-b">
                <TabsList>
                    {subjects.map(subject => (
                        <TabsTrigger key={subject.name} value={subject.name}>{subject.name}</TabsTrigger>
                    ))}
                </TabsList>
            </div>
            {subjects.map(subject => (
                <TabsContent key={subject.name} value={subject.name} className="m-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead className="hidden sm:table-cell">File Size</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {subject.pdfs.map(pdf => (
                                <TableRow key={pdf.title}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            <span className="font-medium">{pdf.title}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell">{pdf.size}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <Download className="h-4 w-4" />
                                            <span className="sr-only">Download</span>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
