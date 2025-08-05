
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminSettingsPage() {
    return (
        <div>
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Site Settings</CardTitle>
                <CardDescription>Manage global site settings like logo, colors, and backgrounds.</CardDescription>
            </CardHeader>
            <div className="p-6">
                 <p className="text-muted-foreground">Site settings interface will be built here.</p>
            </div>
        </div>
    )
}
