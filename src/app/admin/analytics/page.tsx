
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminAnalyticsPage() {
    return (
        <div>
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Analytics</CardTitle>
                <CardDescription>View website traffic and sales data.</CardDescription>
            </CardHeader>
            <div className="p-6">
                 <p className="text-muted-foreground">Analytics dashboard will be built here.</p>
            </div>
        </div>
    )
}
