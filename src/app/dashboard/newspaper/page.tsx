
'use client';

import { Newspaper, FileText, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const newspapers = [
  { date: "August 15, 2024", name: "The Hindu - Analysis", size: "12.5 MB", url: "/pdfs/placeholder.pdf" },
  { date: "August 14, 2024", name: "The Hindu - Analysis", size: "11.9 MB", url: "/pdfs/placeholder.pdf" },
  { date: "August 13, 2024", name: "The Hindu - Analysis", size: "13.1 MB", url: "/pdfs/placeholder.pdf" },
  { date: "August 12, 2024", name: "Indian Express - Explained", size: "10.5 MB", url: "/pdfs/placeholder.pdf" },
  { date: "August 11, 2024", name: "Indian Express - Explained", size: "9.8 MB", url: "/pdfs/placeholder.pdf" },
];

export default function DailyNewspaperPage() {

    const openPdfInNewTab = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-md">
            <Newspaper className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Daily Newspaper</h1>
            <p className="text-muted-foreground">Stay updated with important news analysis.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Recent Uploads</CardTitle>
            <CardDescription>Read the daily newspaper analysis PDFs directly in your browser.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {newspapers.map((newspaper, index) => (
                    <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border bg-background hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3 mb-2 sm:mb-0">
                            <FileText className="h-5 w-5 text-primary" />
                            <div>
                                <p className="font-semibold">{newspaper.name}</p>
                                <p className="text-sm text-muted-foreground">{newspaper.date} • {newspaper.size}</p>
                            </div>
                        </div>
                        <Button onClick={() => openPdfInNewTab(newspaper.url)}>
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View PDF
                        </Button>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
