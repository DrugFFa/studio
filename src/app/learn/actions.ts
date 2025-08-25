'use server';

import { answerBackendQuestion, type AnswerBackendQuestionInput } from '@/ai/flows/answer-backend-questions';
import { z } from 'zod';

const AnswerSchema = z.object({
  question: z.string(),
});

export async function getAiAnswer(input: AnswerBackendQuestionInput) {
  const validatedInput = AnswerSchema.safeParse(input);

  if (!validatedInput.success) {
    return {
      error: 'Invalid input.',
    };
  }

  try {
    const response = await answerBackendQuestion(validatedInput.data);
    return {
      answer: response.answer,
    };
  } catch (error) {
    return {
      error: 'An error occurred while processing your question.',
    };
  }
}
