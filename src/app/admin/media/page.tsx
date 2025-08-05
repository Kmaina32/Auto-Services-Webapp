
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminMediaPage() {
    return (
        <div>
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Manage Media</CardTitle>
                <CardDescription>Update featured videos and social media content.</CardDescription>
            </CardHeader>
            <div className="p-6">
                 <p className="text-muted-foreground">Media management interface will be built here.</p>
            </div>
        </div>
    )
}
