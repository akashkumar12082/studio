import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-950 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <ShieldCheck className="w-16 h-16 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Admin Panel</CardTitle>
            <CardDescription>This area is restricted to administrators only.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-center text-muted-foreground">
                Welcome, superuser. Content management features will be available here.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
