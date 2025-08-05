import { products } from '@/lib/products';
import { ProductCard } from './components/product-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const categories = ['All', 'T-shirts', 'Hoodies', 'Stickers', 'Caps', 'Accessories'];

export default function ShopPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">4Real.KE Merch Shop</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Gear up for your next adventure. High-quality apparel and accessories for the true enthusiast.
          </p>
        </div>

        <Tabs defaultValue="All" className="w-full">
            <div className="flex justify-center mb-8">
                <TabsList>
                    {categories.map(category => (
                        <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                    ))}
                </TabsList>
            </div>
            
            <TabsContent value="All">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </TabsContent>
            
            {categories.slice(1).map(category => (
                 <TabsContent key={category} value={category}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {products.filter(p => p.category === category).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </TabsContent>
            ))}
        </Tabs>
      </div>
    </div>
  );
}
