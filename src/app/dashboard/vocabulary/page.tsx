import { SpellCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


const dailyWords = [
  { word: "Abnegation", mnemonic: "Ab-ne-GATION: Deny a nation. Self-denial." },
  { word: "Bellicose", mnemonic: "BELLY-COSE: Someone who has a belly and is cose (close) to a fight. Warlike." },
  { word: "Capricious", mnemonic: "CAPRI-CIOUS: Capri pants prices are unpredictable. Fickle." },
  { word: "Debilitate", mnemonic: "DE-BILITY: Make weak. To weaken." },
  { word: "Effervescent", mnemonic: "EFFER-VESCENT: Smells like fever relief tablets. Bubbly, lively." },
  { word: "Fastidious", mnemonic: "FAST-IDIOUS: One who is fast to find idiots. Meticulous." },
  { word: "Garrulous", mnemonic: "GARRU-LOUS: Sounds like 'girls'. Girls talk a lot. Talkative." },
];

const oneWordSubstitutions = [
    { term: "A person who can endure pain or hardship without showing their feelings or complaining.", substitute: "Stoic" },
    { term: "A state of perfect balance.", substitute: "Equilibrium" },
    { term: "One who is new to a profession or activity.", substitute: "Neophyte" },
    { term: "A person who is excessively fond of themselves.", substitute: "Narcissist" },
];

const idiomsAndPhrases = [
    { idiom: "Bite the bullet", meaning: "To endure a difficult or unpleasant situation with courage." },
    { idiom: "A blessing in disguise", meaning: "Something that seems bad at first but results in something good." },
    { idiom: "Break a leg", meaning: "A way to wish someone good luck." },
    { idiom: "Once in a blue moon", meaning: "Something that happens very rarely." },
]


export default function VocabularyBuilderPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-100 dark:bg-indigo-900/50 p-2 rounded-md">
            <SpellCheck className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Vocabulary Builder</h1>
            <p className="text-muted-foreground">Master words, phrases, and more.</p>
        </div>
      </div>
      
      <Tabs defaultValue="daily-words">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="daily-words">Daily Words</TabsTrigger>
            <TabsTrigger value="ows">One Word Substitution</TabsTrigger>
            <TabsTrigger value="idioms">Idioms & Phrases</TabsTrigger>
        </TabsList>
        <TabsContent value="daily-words" className="mt-4">
             <Card>
                <CardHeader>
                    <CardTitle>Today's Words</CardTitle>
                    <CardDescription>Learn new words with memory tricks.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Carousel className="w-full max-w-xl mx-auto" opts={{ loop: true }}>
                        <CarouselContent>
                            {dailyWords.map((item, index) => (
                                <CarouselItem key={index}>
                                    <div className="p-1">
                                    <Card>
                                        <CardContent className="flex flex-col items-center justify-center p-6 aspect-video bg-muted/50 rounded-lg">
                                            <p className="text-3xl font-bold tracking-wider uppercase">{item.word}</p>
                                            <p className="text-lg text-muted-foreground mt-4 text-center">{item.mnemonic}</p>
                                        </CardContent>
                                    </Card>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="-left-12" />
                        <CarouselNext className="-right-12" />
                    </Carousel>
                </CardContent>
             </Card>
        </TabsContent>
        <TabsContent value="ows" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle>One Word Substitutions</CardTitle>
                    <CardDescription>Replace a phrase with a single word.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[60%]">Term</TableHead>
                                <TableHead>Substitute</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {oneWordSubstitutions.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.term}</TableCell>
                                    <TableCell className="font-medium">{item.substitute}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="idioms" className="mt-4">
             <Card>
                <CardHeader>
                    <CardTitle>Idioms & Phrases</CardTitle>
                    <CardDescription>Understand the figurative meaning of common phrases.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/3">Idiom/Phrase</TableHead>
                                <TableHead>Meaning</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {idiomsAndPhrases.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{item.idiom}</TableCell>
                                    <TableCell>{item.meaning}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
