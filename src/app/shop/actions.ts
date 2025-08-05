"use server";

import { getRelatedProductSuggestions } from "@/ai/flows/related-product-suggestions";

export async function getSuggestions(productName: string) {
    try {
        const result = await getRelatedProductSuggestions({ productName });
        return result.suggestions;
    } catch (error) {
        console.error("Error fetching related product suggestions:", error);
        return [];
    }
}
