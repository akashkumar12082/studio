
'use server';

import { aiDoubtSolver, type AIDoubtSolverInput } from '@/ai/flows/ai-doubt-solver';

export async function solveDoubtAction(input: AIDoubtSolverInput) {
  try {
    const result = await aiDoubtSolver(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in AI Doubt Solver:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get an explanation. Details: ${errorMessage}` };
  }
}
