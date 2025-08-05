import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Target, Users } from 'lucide-react';

const milestones = [
  { icon: Award, year: '2021', title: 'Brand Inception', description: '4Real.KE was born from a passion for off-roading and a desire to empower others in the automotive world.' },
  { icon: Users, year: '2022', title: 'First Community Event', description: 'Hosted our first successful off-road community meetup, bringing enthusiasts together.' },
  { icon: Target, year: '2023', title: 'Launch of PPI Services', description: 'Expanded our offerings to include professional Pre-Purchase Inspections, promoting vehicle literacy.' },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Hero Section */}
        <section className="relative h-[40vh] rounded-lg overflow-hidden flex items-center justify-center text-center p-4 mb-16">
          <Image
            src="https://placehold.co/1200x400.png"
            alt="4Real.KE founder portrait"
            data-ai-hint="woman mechanic"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-white">
            <h1 className="text-4xl md:text-6xl font-headline font-bold">The Story of 4Real.KE</h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl">Driven by passion, empowering a community.</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="grid md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-headline font-bold mb-4">Our Journey</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                4Real.KE started not just as a brand, but as a movement. Founded by a female trailblazer in the Kenyan automotive scene, our roots are deeply embedded in the love for off-roading and the satisfaction of understanding a vehicle inside and out. What began as a personal blog documenting off-road adventures quickly grew into a trusted resource for vehicle enthusiasts across the country.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-headline font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are on a mission to demystify the automotive world, especially for those who have felt excluded. We champion vehicle literacy, promote safe and responsible off-roading, and passionately advocate for women in autosports. Every Pre-Purchase Inspection we conduct, every piece of merch we design, and every video we create is a step towards building a more inclusive and knowledgeable automotive community in Kenya and beyond.
              </p>
            </div>
          </div>
          <div className="md:col-span-1">
            <Card>
              <CardContent className="p-6">
                <Image
                  src="https://placehold.co/600x800.png"
                  alt="Founder working on a car"
                  data-ai-hint="woman car"
                  width={600}
                  height={800}
                  className="rounded-md object-cover w-full h-auto"
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Milestones Section */}
        <section className="mt-24">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">Our Milestones</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {milestones.map((milestone) => (
              <Card key={milestone.year} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary text-primary-foreground rounded-full p-4">
                    <milestone.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">{milestone.year}</h3>
                <p className="text-xl font-semibold mt-2">{milestone.title}</p>
                <p className="text-muted-foreground mt-2">{milestone.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
