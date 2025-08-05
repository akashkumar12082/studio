import Image from "next/image";
import { Youtube, UploadCloud } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const youtubePlaylists = [
  { title: "Complete Maths for SSC", creator: "Gagan Pratap", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "math lecture" },
  { title: "English Grammar Rules", creator: "Rani Mam", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "english class" },
  { title: "Reasoning Tricks", creator: "Vikramjeet Sir", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "logic puzzle" },
  { title: "GK/GS Marathon", creator: "Perchamm Classes", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "history lesson" },
];

const uploadedLectures = [
    { title: "Advanced Algebra Session", creator: "Admin Upload", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "algebra blackboard" },
    { title: "Polity Masterclass", creator: "Admin Upload", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "law books" },
];

export default function VideoLecturesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-rose-100 dark:bg-rose-900/50 p-2 rounded-md">
            <Youtube className="h-6 w-6 text-rose-600 dark:text-rose-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Video Lectures</h1>
            <p className="text-muted-foreground">Learn visually from expert-curated content.</p>
        </div>
      </div>
      <Tabs defaultValue="youtube">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="youtube">
                <Youtube className="mr-2 h-4 w-4" />
                YouTube Playlists
            </TabsTrigger>
            <TabsTrigger value="uploaded">
                <UploadCloud className="mr-2 h-4 w-4" />
                Uploaded Lectures
            </TabsTrigger>
        </TabsList>
        <TabsContent value="youtube">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
                {youtubePlaylists.map((video) => (
                    <Card key={video.title} className="overflow-hidden">
                        <CardContent className="p-0">
                            <Image src={video.thumbnail} alt={video.title} width={600} height={400} className="w-full h-40 object-cover" data-ai-hint={video.dataAiHint} />
                            <div className="p-4">
                                <h3 className="font-semibold text-lg">{video.title}</h3>
                                <p className="text-sm text-muted-foreground">{video.creator}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="uploaded">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
                 {uploadedLectures.map((video) => (
                    <Card key={video.title} className="overflow-hidden">
                        <CardContent className="p-0">
                            <Image src={video.thumbnail} alt={video.title} width={600} height={400} className="w-full h-40 object-cover" data-ai-hint={video.dataAiHint}/>
                            <div className="p-4">
                                <h3 className="font-semibold text-lg">{video.title}</h3>
                                <p className="text-sm text-muted-foreground">{video.creator}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
