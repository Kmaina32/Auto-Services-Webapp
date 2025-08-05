import { Button } from '@/components/ui/button';
import { ProductCard } from '@/app/shop/components/product-card';
import { products } from '@/lib/products';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Youtube } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Off-road vehicle in action"
          data-ai-hint="off-road vehicle"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center gap-6 px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold drop-shadow-lg">
            4Real and pull through that terrain
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-primary-foreground/90">
            Your hub for Pre-Purchase Inspections, off-roading adventures, and exclusive merch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button asChild size="lg" className="font-bold text-lg">
              <Link href="/booking">Book PPI Inspection</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
              <Link href="/shop">Shop Merch</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold text-lg bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <a href="https://www.youtube.com/@4real_ke" target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-6 w-6" />
                Watch on YouTube
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section id="featured-merch" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Featured Merch</h2>
            <Button asChild variant="link" className="text-primary hover:text-primary/80">
              <Link href="/shop">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="media" className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-8">
            Latest Adventures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/dgoR1wqsE18" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/IEYa8A_Mk-0" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/qO64l9p2D-E" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>
          <div className="text-center mt-8">
            <Button asChild size="lg" variant="outline">
              <Link href="/media">See More on our Media Page</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
