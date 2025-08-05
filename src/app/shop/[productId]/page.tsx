import { products } from '@/lib/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { RelatedProducts } from './components/related-products';
import { ShoppingCart, Truck } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const product = products.find((p) => p.id === params.productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Product Images */}
          <div>
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((src, index) => (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="aspect-square relative">
                          <Image
                            src={src}
                            alt={`${product.name} image ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <Badge variant="secondary">{product.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold">{product.name}</h1>
            <p className="text-3xl font-bold text-primary">Ksh {product.price.toLocaleString()}</p>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            
            <div className="pt-4">
              <Button size="lg" className="w-full md:w-auto font-bold text-lg">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
            </div>
            
            <Card className="bg-secondary/50">
                <CardContent className="p-4 flex items-center gap-4">
                    <Truck className="h-6 w-6 text-accent"/>
                    <p className="text-sm text-muted-foreground">Nationwide delivery available. Estimated delivery time: 2-4 business days.</p>
                </CardContent>
            </Card>

          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-24">
            <RelatedProducts productName={product.name} />
        </div>
      </div>
    </div>
  );
}
