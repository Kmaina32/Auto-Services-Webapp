
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, ShoppingBag, BarChart, Camera } from 'lucide-react';
import Link from 'next/link';

const adminSections = [
    { href: "/admin/products", icon: ShoppingBag, title: "Product Management", description: "Add, edit, and remove products from the shop." },
    { href: "/admin/media", icon: Camera, title: "Media Management", description: "Update media and featured content." },
    { href: "/admin/settings", icon: Settings, title: "Site Settings", description: "Manage logo, colors, and global settings." },
    { href: "/admin/analytics", icon: BarChart, title: "Analytics", description: "View site performance and sales data." },
]

export default function AdminDashboardPage() {
  return (
    <div>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Admin Dashboard</CardTitle>
        <CardDescription>Welcome to the control center for your 4Real.KE website.</CardDescription>
      </CardHeader>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {adminSections.map(section => (
                <Link href={section.href} key={section.title} className="block">
                    <div className="p-6 border rounded-lg hover:bg-secondary transition-colors h-full">
                        <section.icon className="h-8 w-8 text-primary mb-4" />
                        <h3 className="font-headline text-xl font-semibold">{section.title}</h3>
                        <p className="text-muted-foreground mt-1">{section.description}</p>
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
