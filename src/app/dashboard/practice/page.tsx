import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const practiceData = {
    Maths: {
        Algebra: ["Type 1: Basic Formulas", "Type 2: Quadratic Equations", "Type 3: Polynomials"],
        Geometry: ["Type 1: Circles", "Type 2: Triangles", "Type 3: Quadrilaterals"],
        Trigonometry: ["Type 1: Ratios & Identities", "Type 2: Heights & Distances"],
    },
    Reasoning: {
        Syllogism: ["Type 1: Two Statements", "Type 2: Three Statements", "Type 3: Possibility Cases"],
        "Blood Relations": ["Type 1: Pointing To", "Type 2: Family Tree"],
    },
    English: {
        "Sentence Improvement": ["Type 1: Tense-based", "Type 2: Preposition-based"],
        "Error Spotting": ["Type 1: Subject-Verb Agreement", "Type 2: Article Errors"],
    },
};

export default function PracticeZonePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-red-100 dark:bg-red-900/50 p-2 rounded-md">
            <Dumbbell className="h-6 w-6 text-red-600 dark:text-red-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Practice Zone</h1>
            <p className="text-muted-foreground">Sharpen your skills with targeted practice questions.</p>
        </div>
      </div>
        <Card>
            <CardContent className="p-0">
                <Tabs defaultValue="Maths">
                    <div className="p-4 border-b">
                        <TabsList>
                            {Object.keys(practiceData).map(subject => (
                                <TabsTrigger key={subject} value={subject}>{subject}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {Object.entries(practiceData).map(([subject, chapters]) => (
                        <TabsContent key={subject} value={subject} className="m-0">
                            <Accordion type="single" collapsible className="w-full">
                                {Object.entries(chapters).map(([chapter, types], index) => (
                                <AccordionItem value={`item-${index}`} key={chapter} className="px-6 last:border-b-0">
                                    <AccordionTrigger>{chapter}</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="flex flex-col gap-2">
                                            {types.map(type => (
                                                <div key={type} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                                                    <p className="font-medium">{type}</p>
                                                     <Button asChild>
                                                        <Link href={`/dashboard/quiz/session?title=${encodeURIComponent(`${chapter} - ${type}`)}`}>
                                                            Start Practice
                                                        </Link>
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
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
