import { Library, FileText, Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const libraryData = {
    Maths: {
        Algebra: [
            { title: "Algebra Formulas", size: "2.3 MB" },
            { title: "Advanced Algebra Problems", size: "3.1 MB" },
        ],
        Geometry: [
            { title: "Geometry Theorems", size: "4.1 MB" },
        ],
        Trigonometry: [
            { title: "Trigonometry Basics", size: "1.8 MB" },
            { title: "Heights and Distances", size: "2.5 MB" },
        ]
    },
    Reasoning: {
        Syllogism: [
            { title: "Syllogism Techniques", size: "3.5 MB" },
        ],
        "Blood Relations": [
             { title: "Blood Relation Practice Set", size: "1.9 MB" },
        ],
         Analogy: [
            { title: "Analogy Practice Questions", size: "2.2 MB" },
        ],
    },
    English: {
        "Sentence Improvement": [
             { title: "100 Sentence Improvement Qs", size: "1.5 MB" },
        ],
        "Error Spotting": [
            { title: "Grammar Rules Cheat Sheet", size: "5.4 MB" },
        ],
        "Idioms & Phrases": [
            { title: "100 Most Common Idioms", size: "1.2 MB" },
        ]
    },
    GK: {
        History: [
            { title: "Indian History Timeline", size: "6.7 MB" },
        ],
        Polity: [
            { title: "Polity Important Articles", size: "3.3 MB" },
        ],
        Geography: [
            { title: "Indian Geography Notes", size: "4.5 MB" },
        ]
    },
};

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
                    {Object.keys(libraryData).map(subject => (
                        <TabsTrigger key={subject} value={subject}>{subject}</TabsTrigger>
                    ))}
                </TabsList>
            </div>
            {Object.entries(libraryData).map(([subject, chapters]) => (
                <TabsContent key={subject} value={subject} className="m-0">
                     <Accordion type="single" collapsible className="w-full">
                        {Object.entries(chapters).map(([chapter, pdfs], index) => (
                        <AccordionItem value={`item-${index}`} key={chapter} className="px-6 last:border-b-0">
                            <AccordionTrigger>{chapter}</AccordionTrigger>
                            <AccordionContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead className="hidden sm:table-cell">File Size</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {pdfs.map(pdf => (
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
                            </AccordionContent>
                        </AccordionItem>
                        ))}
                    </Accordion>
                </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
