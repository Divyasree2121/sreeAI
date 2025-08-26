'use server';

/**
 * @fileOverview Generates an icon image.
 *
 * - generateIcon - A function that generates an icon from a text prompt.
 * - GenerateIconInput - The input type for the generateIcon function.
 * - GenerateIconOutput - The return type for the generateIcon function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIconInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate the icon from.'),
});
export type GenerateIconInput = z.infer<typeof GenerateIconInputSchema>;

const GenerateIconOutputSchema = z.object({
  dataUri: z.string().describe('The generated icon as a data URI.'),
});
export type GenerateIconOutput = z.infer<typeof GenerateIconOutputSchema>;

export async function generateIcon(input: GenerateIconInput): Promise<GenerateIconOutput> {
  return generateIconFlow(input);
}

const generateIconFlow = ai.defineFlow(
  {
    name: 'generateIconFlow',
    inputSchema: GenerateIconInputSchema,
    outputSchema: GenerateIconOutputSchema,
  },
  async input => {
    const { media } = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: input.prompt,
    });
    
    return { dataUri: media.url! };
  }
);
