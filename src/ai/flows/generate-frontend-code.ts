'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating React/Next.js frontend code from a natural language description.
 *
 * - generateFrontendCode - A function that takes a natural language description and returns React/Next.js code.
 * - GenerateFrontendCodeInput - The input type for the generateFrontendCode function.
 * - GenerateFrontendCodeOutput - The return type for the generateFrontendCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFrontendCodeInputSchema = z.object({
  description: z
    .string()
    .describe(
      'A natural language description of the web application frontend to generate.'
    ),
});
export type GenerateFrontendCodeInput = z.infer<typeof GenerateFrontendCodeInputSchema>;

const GenerateFrontendCodeOutputSchema = z.object({
  code: z
    .string()
    .describe(
      'The generated React/Next.js code for the described frontend application.'
    ),
});
export type GenerateFrontendCodeOutput = z.infer<typeof GenerateFrontendCodeOutputSchema>;

export async function generateFrontendCode(
  input: GenerateFrontendCodeInput
): Promise<GenerateFrontendCodeOutput> {
  return generateFrontendCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFrontendCodePrompt',
  input: {schema: GenerateFrontendCodeInputSchema},
  output: {schema: GenerateFrontendCodeOutputSchema},
  prompt: `You are an expert React/Next.js developer. Generate clean, well-formatted React/Next.js code based on the following description:

{{{description}}}

Make sure the code is functional and uses best practices. Only return the code, do not include any other explanation.
`,
});

const generateFrontendCodeFlow = ai.defineFlow(
  {
    name: 'generateFrontendCodeFlow',
    inputSchema: GenerateFrontendCodeInputSchema,
    outputSchema: GenerateFrontendCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
