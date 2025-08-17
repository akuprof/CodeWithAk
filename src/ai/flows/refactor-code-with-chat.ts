'use server';
/**
 * @fileOverview A code refactoring AI agent that uses a chat interface.
 *
 * - refactorCodeWithChat - A function that handles the code refactoring process based on chat instructions.
 * - RefactorCodeWithChatInput - The input type for the refactorCodeWithChat function.
 * - RefactorCodeWithChatOutput - The return type for the refactorCodeWithChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefactorCodeWithChatInputSchema = z.object({
  codebase: z
    .string()
    .describe('The current codebase to be refactored.'),
  instructions: z
    .string()
    .describe('Chat-based instructions for refactoring the code.'),
  projectContext: z
    .string()
    .describe('The project context to provide more relevant refactoring suggestions'),
});
export type RefactorCodeWithChatInput = z.infer<
  typeof RefactorCodeWithChatInputSchema
>;

const RefactorCodeWithChatOutputSchema = z.object({
  refactoredCodebase: z
    .string()
    .describe('The refactored codebase based on the instructions.'),
  suggestions: z
    .string()
    .describe('AI suggests code improvements based on project context'),
});
export type RefactorCodeWithChatOutput = z.infer<
  typeof RefactorCodeWithChatOutputSchema
>;

export async function refactorCodeWithChat(
  input: RefactorCodeWithChatInput
): Promise<RefactorCodeWithChatOutput> {
  return refactorCodeWithChatFlow(input);
}

const suggestCodeImprovements = ai.defineTool({
  name: 'suggestCodeImprovements',
  description: 'AI suggests code improvements based on project context.',
  inputSchema: z.object({
    codebase: z.string().describe('The current codebase.'),
    projectContext: z.string().describe('The project context.'),
  }),
  outputSchema: z.string(),
},
async (input) => {
  return `Here is a list of code improvements based on the project context: [Add error handling, implement state management using Redux, and improve UI responsiveness]`;
});

const prompt = ai.definePrompt({
  name: 'refactorCodeWithChatPrompt',
  input: {schema: RefactorCodeWithChatInputSchema},
  output: {schema: RefactorCodeWithChatOutputSchema},
  tools: [suggestCodeImprovements],
  prompt: `You are an AI code refactoring expert. A developer will provide a codebase and instructions on how to refactor the code using a chat-based interface.

Current Codebase:
{{codebase}}

Refactoring Instructions:
{{instructions}}

Project Context:
{{projectContext}}

Based on the instructions, refactor the codebase. Return the complete refactored codebase. Also, use the suggestCodeImprovements tool to provide suggestions for code improvements based on the project context.
`,
});

const refactorCodeWithChatFlow = ai.defineFlow(
  {
    name: 'refactorCodeWithChatFlow',
    inputSchema: RefactorCodeWithChatInputSchema,
    outputSchema: RefactorCodeWithChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
