import { Target } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const plans = {
    "30 Days": [
        { task: "Complete Algebra Section", done: true },
        { task: "Finish 5 English Mock Tests", done: true },
        { task: "Revise History Notes", done: false },
        { task: "Learn 300 New Vocabulary Words", done: false },
    ],
    "60 Days": [
        { task: "Complete Maths Syllabus", done: true },
        { task: "Complete Reasoning Syllabus", done: true },
        { task: "Revise English Grammar", done: true },
        { task: "Cover Modern Indian History", done: false },
        { task: "Practice 10 Full-Length Mocks", done: false },
    ],
    "90 Days": [
        { task: "Complete Entire SSC CGL Syllabus", done: true },
        { task: "Revise all subjects twice", done: true },
        { task: "Practice 25 Full-Length Mocks", done: false },
        { task: "Analyze all PYQs from 2018-2024", done: false },
    ],
};

export default function TargetTrackerPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="bg-pink-100 dark:bg-pink-900/50 p-2 rounded-md">
            <Target className="h-6 w-6 text-pink-600 dark:text-pink-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Target Tracker</h1>
            <p className="text-muted-foreground">Stay on track with your study plans.</p>
        </div>
      </div>
      
      <Tabs defaultValue="60 Days">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="30 Days">30-Day Plan</TabsTrigger>
            <TabsTrigger value="60 Days">60-Day Plan</TabsTrigger>
            <TabsTrigger value="90 Days">90-Day Plan</TabsTrigger>
        </TabsList>

        {Object.entries(plans).map(([planName, tasks]) => {
            const completedTasks = tasks.filter(task => task.done).length;
            const progress = (completedTasks / tasks.length) * 100;

            return (
                <TabsContent key={planName} value={planName}>
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>{planName} Sprint</CardTitle>
                            <CardDescription>Your progress for this study plan.</CardDescription>
                            <div className="flex items-center gap-4 pt-2">
                                <Progress value={progress} className="w-[60%]" />
                                <span className="text-sm font-medium text-muted-foreground">{Math.round(progress)}% Complete</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {tasks.map((task, index) => (
                                    <div key={index} className="flex items-center space-x-3 p-3 rounded-md bg-muted/50">
                                        <Checkbox id={`task-${planName}-${index}`} checked={task.done} />
                                        <Label htmlFor={`task-${planName}-${index}`} className={`flex-1 ${task.done ? 'line-through text-muted-foreground' : ''}`}>
                                            {task.task}
                                        </Label>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            )
        })}
      </Tabs>
    </div>
  );
}
