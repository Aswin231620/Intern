'use server';
/**
 * @fileOverview This file contains the Genkit flow for generating a teaching philosophy statement.
 *
 * - generateTeachingPhilosophy - A function that generates a teaching philosophy based on provided context or keywords.
 * - GenerateTeachingPhilosophyInput - The input type for the generateTeachingPhilosophy function.
 * - GenerateTeachingPhilosophyOutput - The return type for the generateTeachingPhilosophy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTeachingPhilosophyInputSchema = z.object({
  academicContext: z.string().optional().describe('The academic context or field of the teacher.'),
  keywords: z.string().optional().describe('Keywords or key principles the teacher wants to include in their philosophy.'),
}).refine(data => data.academicContext || data.keywords, {
  message: "Either academicContext or keywords must be provided."
});
export type GenerateTeachingPhilosophyInput = z.infer<typeof GenerateTeachingPhilosophyInputSchema>;

const GenerateTeachingPhilosophyOutputSchema = z.object({
  philosophyStatement: z.string().describe('The generated teaching philosophy statement.'),
});
export type GenerateTeachingPhilosophyOutput = z.infer<typeof GenerateTeachingPhilosophyOutputSchema>;

const generateTeachingPhilosophyPrompt = ai.definePrompt({
  name: 'generateTeachingPhilosophyPrompt',
  input: {schema: GenerateTeachingPhilosophyInputSchema},
  output: {schema: GenerateTeachingPhilosophyOutputSchema},
  prompt: `You are an AI assistant specialized in crafting professional and unique teaching philosophy statements for educators.
Your goal is to generate a compelling teaching philosophy based on the provided information.

Guidelines:
- The statement should be professional, articulate, and reflect a deep understanding of educational principles.
- Aim for a concise yet comprehensive statement, typically between 200-400 words.
- Incorporate a clear vision for student learning, pedagogical approaches, and commitment to the academic field.

Based on the following details, please generate a teaching philosophy statement:

{{#if academicContext}}
Academic Context: {{{academicContext}}}
{{/if}}

{{#if keywords}}
Keywords/Principles to include: {{{keywords}}}
{{/if}}

Please structure your response as a JSON object with a single field 'philosophyStatement'.
`,
});

const generateTeachingPhilosophyFlow = ai.defineFlow(
  {
    name: 'generateTeachingPhilosophyFlow',
    inputSchema: GenerateTeachingPhilosophyInputSchema,
    outputSchema: GenerateTeachingPhilosophyOutputSchema,
  },
  async (input) => {
    if (!input.academicContext && !input.keywords) {
      throw new Error("Either academicContext or keywords must be provided.");
    }

    const {output} = await generateTeachingPhilosophyPrompt(input);
    return output!;
  }
);

export async function generateTeachingPhilosophy(input: GenerateTeachingPhilosophyInput): Promise<GenerateTeachingPhilosophyOutput> {
  return generateTeachingPhilosophyFlow(input);
}
