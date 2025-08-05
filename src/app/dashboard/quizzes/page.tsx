
import Link from "next/link";
import { BrainCircuit, Lock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const chapterQuizzes = {
    Maths: ["Algebra", "Geometry", "Trigonometry"],
    Reasoning: ["Syllogism", "Blood Relations", "Analogy"],
    English: ["Sentence Improvement", "Error Spotting", "Idioms & Phrases"],
    GK: ["History", "Polity", "Geography"],
};

const pyqQuizzes = {
    "2024": [
        { name: "Tier 1 - Set 1", questions: 100, time: 60 },
        { name: "Tier 1 - Set 2", questions: 100, time: 60 },
        { name: "Tier 2 - Paper 1", questions: 130, time: 135 }
    ],
    "2023": [
        { name: "Tier 1 - Set 1", questions: 100, time: 60 },
        { name: "Tier 1 - Set 2", questions: 100, time: 60 },
        { name: "Tier 2 - Paper 1", questions: 130, time: 135 }
    ],
    "2022": [
        { name: "Tier 1 - Set 1", questions: 100, time: 60 },
        { name: "Tier 1 - Set 2", questions: 100, time: 60 }
    ],
    "2021": [
        { name: "Tier 1 - Set 1", questions: 100, time: 60 }
    ],
};

export default function QuizZonePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-sky-100 dark:bg-sky-900/50 p-2 rounded-md">
            <BrainCircuit className="h-6 w-6 text-sky-600 dark:text-sky-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Quiz Zone</h1>
            <p className="text-muted-foreground">Challenge yourself and test your knowledge.</p>
        </div>
      </div>
      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="chapters">
            <div className="p-4 border-b">
                <TabsList>
                    <TabsTrigger value="chapters">Chapter-wise</TabsTrigger>
                    <TabsTrigger value="pyq">Past Year Questions</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="chapters" className="m-0">
              <Accordion type="multiple" className="w-full">
                {Object.entries(chapterQuizzes).map(([subject, chapters], index) => (
                  <AccordionItem value={`item-${index}`} key={subject} className="px-6 last:border-b-0">
                    <AccordionTrigger>{subject}</AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-2">
                        {chapters.map(chapter => (
                          <div key={chapter} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                            <p className="font-medium">{chapter} Quiz</p>
                            <Button asChild>
                              <Link href={`/dashboard/quiz/session?title=${encodeURIComponent(`${chapter} Quiz`)}`}>
                                Start Quiz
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
            <TabsContent value="pyq" className="m-0">
                <Accordion type="multiple" className="w-full">
                    {Object.entries(pyqQuizzes).map(([year, sets], index) => (
                    <AccordionItem value={`item-${index}`} key={year} className="px-6 last:border-b-0">
                        <AccordionTrigger>{year} Papers</AccordionTrigger>
                        <AccordionContent>
                        <div className="flex flex-col gap-2">
                            {sets.map(set => (
                                <div key={set.name} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                                    <p className="font-medium">{set.name} ({set.questions} Qs)</p>
                                    <Button asChild>
                                        <Link href={`/dashboard/quiz/session?title=${encodeURIComponent(`${year} ${set.name}`)}&questions=${set.questions}&time=${set.time}`}>
                                            Start Quiz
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
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
