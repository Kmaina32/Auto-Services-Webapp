import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/shop/${product.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative aspect-square w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.data_ai_hint}
          />
        </div>
        <CardContent className="p-4 flex flex-col flex-grow">
            <Badge variant="secondary" className="w-fit mb-2">{product.category}</Badge>
            <h3 className="font-semibold font-headline text-lg flex-grow">{product.name}</h3>
            <p className="text-lg font-bold text-primary mt-2">Ksh {product.price.toLocaleString()}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
