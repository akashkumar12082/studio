'use server';

import { aiDoubtSolver, type AIDoubtSolverInput } from '@/ai/flows/ai-doubt-solver';

export async function solveDoubtAction(input: AIDoubtSolverInput) {
  try {
    const result = await aiDoubtSolver(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in AI Doubt Solver:', error);
    return { success: false, error: 'Failed to get an explanation. Please try again.' };
  }
}
