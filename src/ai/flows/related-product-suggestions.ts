// related-product-suggestions.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting related products
 * in the merch shop based on the item currently being viewed.
 *
 * - `getRelatedProductSuggestions` -  A function that takes a product name and returns a list of related product suggestions.
 * - `RelatedProductSuggestionsInput` - The input type for the `getRelatedProductSuggestions` function.
 * - `RelatedProductSuggestionsOutput` - The output type for the `getRelatedProductSuggestions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RelatedProductSuggestionsInputSchema = z.object({
  productName: z.string().describe('The name of the product currently being viewed.'),
});
export type RelatedProductSuggestionsInput = z.infer<
  typeof RelatedProductSuggestionsInputSchema
>;

const RelatedProductSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of related product suggestions.'),
});
export type RelatedProductSuggestionsOutput = z.infer<
  typeof RelatedProductSuggestionsOutputSchema
>;

export async function getRelatedProductSuggestions(
  input: RelatedProductSuggestionsInput
): Promise<RelatedProductSuggestionsOutput> {
  return relatedProductSuggestionsFlow(input);
}

const relatedProductSuggestionsPrompt = ai.definePrompt({
  name: 'relatedProductSuggestionsPrompt',
  input: {schema: RelatedProductSuggestionsInputSchema},
  output: {schema: RelatedProductSuggestionsOutputSchema},
  prompt: `You are an expert in product recommendations for an off-roading and automotive merchandise shop.

  Based on the current product being viewed, suggest other products that the user might be interested in purchasing alongside it.
  Return a list of product names.

  Current Product: {{{productName}}}

  Suggestions:`,
});

const relatedProductSuggestionsFlow = ai.defineFlow(
  {
    name: 'relatedProductSuggestionsFlow',
    inputSchema: RelatedProductSuggestionsInputSchema,
    outputSchema: RelatedProductSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await relatedProductSuggestionsPrompt(input);
    return output!;
  }
);
