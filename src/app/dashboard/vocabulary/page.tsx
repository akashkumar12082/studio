import { SpellCheck, ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const vocabulary = [
  { word: "Abnegation", mnemonic: "Ab-ne-GATION: Deny a nation. Self-denial." },
  { word: "Bellicose", mnemonic: "BELLY-COSE: Someone who has a belly and is cose (close) to a fight. Warlike." },
  { word: "Capricious", mnemonic: "CAPRI-CIOUS: Capri pants prices are unpredictable. Fickle." },
  { word: "Debilitate", mnemonic: "DE-BILITY: Make weak. To weaken." },
  { word: "Effervescent", mnemonic: "EFFER-VESCENT: Smells like fever relief tablets. Bubbly, lively." },
  { word: "Fastidious", mnemonic: "FAST-IDIOUS: One who is fast to find idiots. Meticulous." },
  { word: "Garrulous", mnemonic: "GARRU-LOUS: Sounds like 'girls'. Girls talk a lot. Talkative." },
  { word: "Hapless", mnemonic: "HAP-LESS: Having less happiness. Unlucky." },
  { word: "Iconoclast", mnemonic: "ICONO-CLAST: Breaks icons. Attacks cherished beliefs." },
  { word: "Juxtaposition", mnemonic: "JUXTA-POSITION: Placing things next to each other. Close placement." },
];

export default function VocabularyBuilderPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-100 dark:bg-indigo-900/50 p-2 rounded-md">
            <SpellCheck className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Vocabulary Builder</h1>
            <p className="text-muted-foreground">Learn 10 new words daily with memory tricks.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Today's Word: {vocabulary[0].word}</CardTitle>
                <CardDescription>Word 1 of 10</CardDescription>
            </CardHeader>
            <CardContent className="text-center bg-muted/50 p-10 rounded-lg">
                <p className="text-2xl font-bold tracking-wider uppercase">{vocabulary[0].word}</p>
                <p className="text-lg text-muted-foreground mt-2">{vocabulary[0].mnemonic}</p>
            </CardContent>
            <CardFooter className="flex justify-between mt-4">
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                </Button>
                <Button>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>

         {vocabulary.slice(1, 5).map((item, index) => (
             <Card key={item.word}>
                <CardHeader>
                    <CardTitle>{item.word}</CardTitle>
                    <CardDescription>Word {index + 2} of 10</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{item.mnemonic}</p>
                </CardContent>
            </Card>
         ))}

      </div>
    </div>
  );
}
