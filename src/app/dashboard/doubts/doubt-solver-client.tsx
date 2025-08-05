'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { solveDoubtAction } from './actions';
import type { AIDoubtSolverOutput } from '@/ai/flows/ai-doubt-solver';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  question: z.string().min(10, 'Please enter a question of at least 10 characters.'),
});

type FormValues = z.infer<typeof FormSchema>;

export default function DoubtSolverClient() {
  const [result, setResult] = useState<AIDoubtSolverOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      question: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);

    const response = await solveDoubtAction(data);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    }

    setIsLoading(false);
  };

  return (
    <>
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Ask a Question</CardTitle>
              <CardDescription>
                Enter your doubt below, and our AI tutor will provide an explanation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="question"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Your Question</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Explain the difference between simple and compound interest."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Thinking...' : 'Solve Doubt'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isLoading && (
         <Card>
            <CardContent className="p-6">
                 <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                        <Bot className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1 space-y-2 py-1">
                        <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                        <div className="space-y-2">
                            <div className="h-4 bg-muted rounded animate-pulse"></div>
                            <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                        </div>
                    </div>
                </div>
            </CardContent>
         </Card>
      )}

      {result && (
        <Card className="bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary"/>
                AI Tutor's Explanation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose dark:prose-invert max-w-none">
                <p>{result.explanation}</p>
            </div>
            {result.wouldBenefitFromSuppliedMaterial && (
              <Alert className="mt-4 bg-background/70">
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Pro Tip!</AlertTitle>
                <AlertDescription>
                  For a deeper understanding, check out related topics in our PDF Library and Video Lectures.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
}
