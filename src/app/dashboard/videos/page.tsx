
'use client';

import { useState } from "react";
import Image from "next/image";
import { Youtube, UploadCloud, Video, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface VideoData {
  title: string;
  creator: string;
  thumbnail: string;
  dataAiHint: string;
  url: string; 
  type: 'youtube' | 'uploaded';
}

const youtubePlaylistsData = {
    Maths: {
        "Complete Syllabus": [
            { title: "Complete Maths for SSC", creator: "Gagan Pratap", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "math lecture", url: "https://www.youtube.com/embed/videoseries?list=PL_2S_9Th2zQ3_wD92n0a9LpYY28f2M3pG", type: 'youtube' },
        ],
    },
    English: {
        "Grammar": [
            { title: "English Grammar Rules", creator: "Rani Mam", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "english class", url: "https://www.youtube.com/embed/videoseries?list=PLs_gl_r2s-A8u-E5A-Jp24pB2nF6_6bY", type: 'youtube' },
        ],
    },
    Reasoning: {
        "All Topics": [
            { title: "Reasoning Tricks", creator: "Vikramjeet Sir", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "logic puzzle", url: "https://www.youtube.com/embed/videoseries?list=PLg_uYm_t-a4Ab0e_s_5zC8A-t5X1X_9oP", type: 'youtube' },
        ],
    },
    GK: {
        "Marathon": [
            { title: "GK/GS Marathon", creator: "Perchamm Classes", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "history lesson", url: "https://www.youtube.com/embed/videoseries?list=PL_2S_9Th2zQ3_wD92n0a9LpYY28f2M3pG", type: 'youtube' },
        ],
    },
};

const uploadedLecturesData = {
    Maths: {
        Algebra: [
            { title: "Advanced Algebra Session", creator: "Admin Upload", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "algebra blackboard", url: "/videos/placeholder.mp4", type: 'uploaded' },
        ],
    },
    GK: {
        Polity: [
            { title: "Polity Masterclass", creator: "Admin Upload", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "law books", url: "/videos/placeholder.mp4", type: 'uploaded' },
        ],
        History: [
            { title: "Ancient History Overview", creator: "Admin Upload", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "history scroll", url: "/videos/placeholder.mp4", type: 'uploaded' },
        ]
    }
};

const youtubeVideosData = {
    Maths: {
        Trigonometry: [
            { title: "Trigonometry Basics in 30 Minutes", creator: "SSC Masters", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "trigonometry formulas", url: "https://www.youtube.com/embed/zmyh_o_29Yc", type: 'youtube' },
        ],
    },
    Reasoning: {
        Syllogism: [
            { title: "How to solve Syllogism questions", creator: "SSC Masters", thumbnail: "https://placehold.co/600x400.png", dataAiHint: "flowchart diagram", url: "https://www.youtube.com/embed/I0sI5nBma-g", type: 'youtube' },
        ],
    },
};


export default function VideoLecturesPage() {
    const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);

    const VideoCard = ({ video }: { video: VideoData }) => (
        <Card key={video.title} className="overflow-hidden group cursor-pointer" onClick={() => setSelectedVideo(video)}>
            <CardContent className="p-0">
                <div className="relative">
                    <Image src={video.thumbnail} alt={video.title} width={600} height={400} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={video.dataAiHint}/>
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Youtube className="h-12 w-12 text-white" />
                    </div>
                </div>
                <div className="p-4">
                    <h3 className="font-semibold">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">{video.creator}</p>
                </div>
            </CardContent>
        </Card>
    );

    const VideoSection = ({ data }: { data: Record<string, Record<string, VideoData[]>> }) => (
        <Card>
            <CardContent className="p-0">
                 <Accordion type="single" collapsible className="w-full">
                    {Object.entries(data).map(([subject, chapters], subjectIndex) => (
                        <AccordionItem value={`subject-${subjectIndex}`} key={subject} className="px-6 border-b last:border-b-0">
                            <AccordionTrigger className="text-lg font-semibold">{subject}</AccordionTrigger>
                            <AccordionContent>
                                <Accordion type="single" collapsible className="w-full">
                                    {Object.entries(chapters).map(([chapter, videos], chapterIndex) => (
                                        <AccordionItem value={`chapter-${chapterIndex}`} key={chapter} className="pl-4 border-none">
                                            <AccordionTrigger>{chapter}</AccordionTrigger>
                                            <AccordionContent className="pt-2">
                                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                                    {videos.map((video) => <VideoCard key={video.url} video={video} />)}
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );

  return (
    <>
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
        <Tabs defaultValue="youtube-videos">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="uploaded">
                    <UploadCloud className="mr-2 h-4 w-4" />
                    Uploaded Lectures
                </TabsTrigger>
                <TabsTrigger value="youtube-videos">
                    <Video className="mr-2 h-4 w-4" />
                    Single YouTube Videos
                </TabsTrigger>
                <TabsTrigger value="youtube-playlists">
                    <Youtube className="mr-2 h-4 w-4" />
                    YouTube Playlists
                </TabsTrigger>
            </TabsList>
            <TabsContent value="uploaded" className="mt-4">
                <VideoSection data={uploadedLecturesData} />
            </TabsContent>
            <TabsContent value="youtube-videos" className="mt-4">
                <VideoSection data={youtubeVideosData} />
            </TabsContent>
            <TabsContent value="youtube-playlists" className="mt-4">
                <VideoSection data={youtubePlaylistsData} />
            </TabsContent>
        </Tabs>
      </div>
      
      <Dialog open={!!selectedVideo} onOpenChange={(isOpen) => !isOpen && setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl p-0">
            {selectedVideo && (
                <>
                <DialogHeader className="p-4 border-b">
                    <DialogTitle>{selectedVideo.title}</DialogTitle>
                </DialogHeader>
                <div className="aspect-video">
                    {selectedVideo.type === 'youtube' ? (
                         <iframe
                            className="w-full h-full"
                            src={selectedVideo.url}
                            title={selectedVideo.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                         <video controls className="w-full h-full" src={selectedVideo.url}>
                            Your browser does not support the video tag.
                        </video>
                    )}
                </div>
                </>
            )}
        </DialogContent>
      </Dialog>
    </>
  );
}
