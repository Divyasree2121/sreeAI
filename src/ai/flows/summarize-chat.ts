'use server';

/**
 * @fileOverview Summarizes long chat threads for quick catch-up.
 *
 * - summarizeChat - A function that summarizes a given chat thread.
 * - SummarizeChatInput - The input type for the summarizeChat function.
 * - SummarizeChatOutput - The return type for the summarizeChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeChatInputSchema = z.object({
  chatThread: z
    .string()
    .describe('The complete chat thread to be summarized.'),
  maxLength: z.number().optional().describe('Maximum length of summary.').default(500),
});

export type SummarizeChatInput = z.infer<typeof SummarizeChatInputSchema>;

const SummarizeChatOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the chat thread, capturing the main points and decisions.'),
});

export type SummarizeChatOutput = z.infer<typeof SummarizeChatOutputSchema>;

export async function summarizeChat(input: SummarizeChatInput): Promise<SummarizeChatOutput> {
  return summarizeChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeChatPrompt',
  input: {schema: SummarizeChatInputSchema},
  output: {schema: SummarizeChatOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing long chat threads.

  Given the following chat thread, provide a concise summary that captures the main points, decisions made, and any important information exchanged. The summary should be no more than {{maxLength}} characters long.
  \nChat Thread:
  {{chatThread}}`,
});

const summarizeChatFlow = ai.defineFlow(
  {
    name: 'summarizeChatFlow',
    inputSchema: SummarizeChatInputSchema,
    outputSchema: SummarizeChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
