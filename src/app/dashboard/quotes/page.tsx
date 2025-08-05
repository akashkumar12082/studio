import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Quote, Upload } from "lucide-react";

const quotes = [
    "The secret of getting ahead is getting started.",
    "The only way to do great work is to love what you do.",
    "Believe you can and you're halfway there.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Don't watch the clock; do what it does. Keep going.",
    "The harder you work for something, the greater you'll feel when you achieve it."
];

export default function MotivationalQuotesPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
                <div className="bg-amber-100 dark:bg-amber-900/50 p-2 rounded-md">
                    <Quote className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Motivational Quotes</h1>
                    <p className="text-muted-foreground">Your daily dose of inspiration.</p>
                </div>
            </div>
            <Button>
                <Upload className="mr-2 h-4 w-4" />
                Upload Quotes (txt)
            </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quotes.map((quote, index) => (
          <Card key={index} className="flex flex-col">
            <CardContent className="p-6 flex-grow flex items-center justify-center">
              <blockquote className="text-center text-lg font-medium">
                &ldquo;{quote}&rdquo;
              </blockquote>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
