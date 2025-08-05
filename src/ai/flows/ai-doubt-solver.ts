'use server';

/**
 * @fileOverview An AI-powered doubt solver flow.
 *
 * - aiDoubtSolver - A function that handles the AI doubt solving process.
 * - AIDoubtSolverInput - The input type for the aiDoubtSolver function.
 * - AIDoubtSolverOutput - The return type for the aiDoubtSolver function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDoubtSolverInputSchema = z.object({
  question: z.string().optional().describe('The optional question from the student.'),
  screenshotDataUri: z.string().optional().describe(
    "An optional screenshot of the doubt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
  ),
}).refine(data => data.question || data.screenshotDataUri, {
    message: "Either a question or a screenshot must be provided.",
});

export type AIDoubtSolverInput = z.infer<typeof AIDoubtSolverInputSchema>;

const AIDoubtSolverOutputSchema = z.object({
  explanation: z.string().describe('The AI-generated explanation for the question.'),
});
export type AIDoubtSolverOutput = z.infer<typeof AIDoubtSolverOutputSchema>;

export async function aiDoubtSolver(input: AIDoubtSolverInput): Promise<AIDoubtSolverOutput> {
  return aiDoubtSolverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDoubtSolverPrompt',
  input: {schema: AIDoubtSolverInputSchema},
  prompt: `You are an expert tutor, skilled at explaining complex topics in simple terms. A student needs help.
  
  {{#if question}}
  They have asked the following question:
  "{{question}}"
  {{/if}}

  {{#if screenshotDataUri}}
  They have also provided a screenshot for context. Please analyze it carefully.
  {{media url=screenshotDataUri}}
  {{/if}}

  {{#unless question}}
  The student has not provided a question, so rely solely on the image to understand and solve their doubt. Explain the concept or problem shown in the screenshot.
  {{/unless}}

  Your task is to provide a clear, concise, and helpful explanation to solve the student's doubt. Directly output the explanation as plain text, without any JSON formatting.
`,
});

const aiDoubtSolverFlow = ai.defineFlow(
  {
    name: 'aiDoubtSolverFlow',
    inputSchema: AIDoubtSolverInputSchema,
    outputSchema: AIDoubtSolverOutputSchema,
  },
  async input => {
    const {text} = await prompt(input);
    const explanation = text;

    if (!explanation) {
      throw new Error("The AI model did not return a valid explanation.");
    }
    return { explanation };
  }
);
