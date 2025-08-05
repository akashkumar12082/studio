'use server';

import { aiDoubtSolver, type AIDoubtSolverInput } from '@/ai/flows/ai-doubt-solver';
import { firebaseApp } from '@/lib/firebase';
import { getAuth, signInWithCustomToken } from 'firebase/auth';
import { headers } from 'next/headers';

async function isAuthenticated() {
    const customToken = headers().get('X-Custom-Token');
    if (!customToken) return false;
    try {
        const auth = getAuth(firebaseApp);
        await signInWithCustomToken(auth, customToken);
        return true;
    } catch (error) {
        console.error("Error verifying user token:", error);
        return false;
    }
}

export async function solveDoubtAction(input: AIDoubtSolverInput) {
  if (!await isAuthenticated()) {
    return { success: false, error: 'Authentication failed. Please log in again.' };
  }

  try {
    const result = await aiDoubtSolver(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in AI Doubt Solver:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get an explanation. Details: ${errorMessage}` };
  }
}
