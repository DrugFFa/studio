'use server';

/**
 * @fileOverview A chatbot flow that answers questions about backend concepts, especially Laravel.
 *
 * - answerBackendQuestion - A function that handles the question answering process.
 * - AnswerBackendQuestionInput - The input type for the answerBackendQuestion function.
 * - AnswerBackendQuestionOutput - The return type for the answerBackendQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerBackendQuestionInputSchema = z.object({
  question: z.string().describe('The question about backend concepts.'),
});
export type AnswerBackendQuestionInput = z.infer<typeof AnswerBackendQuestionInputSchema>;

const AnswerBackendQuestionOutputSchema = z.object({
  answer: z.array(z.string()).describe('The answer to the question, potentially as a series of steps.'),
});
export type AnswerBackendQuestionOutput = z.infer<typeof AnswerBackendQuestionOutputSchema>;

export async function answerBackendQuestion(input: AnswerBackendQuestionInput): Promise<AnswerBackendQuestionOutput> {
  return answerBackendQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerBackendQuestionPrompt',
  input: {schema: AnswerBackendQuestionInputSchema},
  output: {schema: AnswerBackendQuestionOutputSchema},
  prompt: `You are a helpful AI assistant specialized in answering questions about backend concepts, especially related to Laravel.
  Use the following context to answer the question. If the question is not related to backend development or Laravel, politely decline to answer.
  If the answer involves a step-by-step tutorial, provide each step as a separate item in the 'answer' array.
  For general questions, provide the answer in a single-element array.

  Question: {{{question}}}
  `,
});

const answerBackendQuestionFlow = ai.defineFlow(
  {
    name: 'answerBackendQuestionFlow',
    inputSchema: AnswerBackendQuestionInputSchema,
    outputSchema: AnswerBackendQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
