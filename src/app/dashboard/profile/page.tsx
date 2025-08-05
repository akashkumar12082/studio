
'use client';

import { useTheme } from "next-themes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { User, Mail, Award, CheckSquare, Sun, Moon } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardContent className="p-6 flex flex-col items-center gap-4 text-center">
            <Avatar className="h-24 w-24 border-4 border-primary">
            <AvatarImage src="https://placehold.co/100x100.png" alt="@user" data-ai-hint="profile picture" />
            <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <div>
            <h1 className="text-2xl font-bold">Akash Kumar</h1>
            <p className="text-muted-foreground">akashkumar120820004@gmail.com</p>
            </div>
            <Button>Edit Profile</Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" /> About
            </CardTitle>
            <CardDescription>Your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Akash Kumar</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">akashkumar120820004@gmail.com</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" /> Statistics
            </CardTitle>
            <CardDescription>Your performance at a glance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <p className="font-medium">Quizzes Taken</p>
                <p className="font-bold text-lg">25</p>
              </div>
              <div className="flex justify-between items-center text-sm">
                <p className="font-medium">Tasks Completed</p>
                <p className="font-bold text-lg">50</p>
              </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="accuracy" className="text-sm font-medium">Overall Accuracy</Label>
                <div className="flex items-center gap-4">
                    <Progress value={75} id="accuracy" />
                    <span className="font-bold text-lg">75%</span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle>Change Theme</CardTitle>
            <CardDescription>Switch between light and dark mode.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
                <Sun className="h-5 w-5"/>
                <Switch
                    id="theme-switch"
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                />
                <Moon className="h-5 w-5"/>
                <Label htmlFor="theme-switch" className="sr-only">Toggle theme</Label>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
