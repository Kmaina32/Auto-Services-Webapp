
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function AdminProductsPage() {
    return (
        <div>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline text-3xl">Manage Products</CardTitle>
                    <CardDescription>Add, edit, or delete products from your merch shop.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2" />
                    Add Product
                </Button>
            </CardHeader>
            <div className="p-6">
                <p className="text-muted-foreground">Product management interface will be built here.</p>
            </div>
        </div>
    )
}
