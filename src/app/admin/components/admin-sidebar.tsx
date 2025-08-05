
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LayoutDashboard, ShoppingBag, Camera, Settings, BarChart, Home } from 'lucide-react';

const navLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: ShoppingBag },
  { href: '/admin/media', label: 'Media', icon: Camera },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Card>
      <CardContent className="p-4">
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary',
                  pathname === link.href ? 'bg-secondary text-primary' : 'text-muted-foreground'
                )}
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </span>
            </Link>
          ))}
          <hr className="my-2" />
           <Link href="/">
              <span
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary text-muted-foreground'
                )}
              >
                <Home className="h-5 w-5" />
                Back to Site
              </span>
            </Link>
        </nav>
      </CardContent>
    </Card>
  );
}
