"use client";

import { useState, useEffect } from 'react';
import { getSuggestions } from '@/app/shop/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function RelatedProducts({ productName }: { productName: string }) {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchSuggestions() {
            setLoading(true);
            const result = await getSuggestions(productName);
            setSuggestions(result);
            setLoading(false);
        }
        fetchSuggestions();
    }, [productName]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">You Might Also Like</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                             <div key={index} className="space-y-2">
                                <Skeleton className="h-8 w-full" />
                                <Skeleton className="h-6 w-3/4" />
                            </div>
                        ))}
                    </div>
                ) : suggestions.length > 0 ? (
                    <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {suggestions.map((item, index) => (
                            <li key={index} className="bg-secondary/50 p-4 rounded-md text-center hover:bg-secondary transition-colors">
                                <p className="font-semibold">{item}</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground text-center py-4">No suggestions available at the moment.</p>
                )}
            </CardContent>
        </Card>
    );
}
