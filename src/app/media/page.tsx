import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';

const socialPlatforms = [
  { 
    name: 'YouTube', 
    description: 'In-depth reviews, tutorials, and epic off-road adventures.', 
    embed: <iframe className="w-full aspect-video rounded-md" src="https://www.youtube.com/embed/dgoR1wqsE18" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>,
    handle: '@4Real.KE',
    link: 'https://www.youtube.com/@4real_ke',
  },
  { 
    name: 'TikTok', 
    description: 'Quick tips, behind-the-scenes clips, and fun content.', 
    embed: <div className="aspect-[9/16] bg-muted rounded-md flex items-center justify-center text-muted-foreground">TikTok Embed</div>,
    handle: '@4real.ke',
    link: 'https://www.tiktok.com/@4real_ke',
  },
  { 
    name: 'Instagram', 
    description: 'Stunning photos, community stories, and daily updates.', 
    embed: <div className="aspect-square bg-muted rounded-md flex items-center justify-center text-muted-foreground">Instagram Embed</div>,
    handle: '@4real.ke',
    link: 'https://www.instagram.com/4real.ke/',
  },
];

const featuredTrips = [
    {
        embed: <iframe className="w-full h-full" src="https://www.youtube.com/embed/dgoR1wqsE18" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>,
    },
    {
        embed: <iframe className="w-full h-full" src="https://www.youtube.com/embed/gJuyXO6P5us" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>,
    },
    {
        embed: <iframe className="w-full h-full" src="https://www.youtube.com/embed/zjYY7VNP74s" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>,
    }
]

export default function MediaPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">4Real.KE Media Hub</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Follow our journey across platforms. From detailed builds on YouTube to quick clips on TikTok, we've got you covered.
          </p>
        </div>

        {/* Social Media Embeds */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {socialPlatforms.map((platform) => (
            <Card key={platform.name} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{platform.name}</CardTitle>
                <CardDescription>{platform.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                {platform.embed}
                <Button asChild className="w-full mt-4">
                  <a href={platform.link} target="_blank" rel="noopener noreferrer">
                    Follow {platform.handle}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Off-roading Trips Carousel */}
        <section>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-8">Featured Off-Roading Trips</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredTrips.map((trip, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex aspect-video items-center justify-center p-0 rounded-lg overflow-hidden">
                        {trip.embed}
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </section>
      </div>
    </div>
  );
}
