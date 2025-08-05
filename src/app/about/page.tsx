import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, HeartHandshake, ShieldCheck, Trophy, Rocket, HardHat } from 'lucide-react';

const values = [
  { icon: ShieldCheck, title: 'Expertise You Can Trust', description: 'Comprehensive pre-purchase inspections backed by years of experience and training.' },
  { icon: Award, title: 'Passion for Excellence', description: 'A meticulous approach to car repair and inspection, ensuring every vehicle meets Kenya’s stringent safety standards.' },
  { icon: HeartHandshake, title: 'Community-Driven', description: 'A commitment to supporting education and empowerment through meaningful initiatives.' },
  { icon: Trophy, title: 'Adventure-Inspired', description: 'A fearless off-road competitor who brings the same tenacity to her professional work.' },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Hero Section */}
        <section className="relative h-[40vh] rounded-lg overflow-hidden flex items-center justify-center text-center p-4 mb-16">
          <Image
            src="https://pbs.twimg.com/profile_banners/1539101019241689089/1743401986/1500x500"
            alt="Joan of 4Real.KE"
            data-ai-hint="off-road vehicle"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-white">
            <h1 className="text-4xl md:text-6xl font-headline font-bold">About Joan (@4Real_KE)</h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl">Fixing Cars, Conquering Trails, and Building a Brighter Future.</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="grid md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-headline font-bold mb-4">Your Trusted Automotive Expert and Off-Road Champion</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Welcome to the world of Joan, known on X as @4Real_KE, a passionate Kenyan automotive expert, off-road adventurer, and community advocate who brings skill, grit, and heart to everything she does. With a deep love for cars, a knack for conquering tough terrains, and a commitment to uplifting others, Joan is redefining what it means to be a trailblazer in Kenya’s automotive and adventure scene.
              </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><HardHat /> Master of Automotive Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                    Joan is a highly skilled car inspection and repair professional with a reputation for precision and integrity. Specializing in pre-purchase vehicle inspections, she ensures that every car meets the highest safety and performance standards, giving clients peace of mind before they hit the road. Her thorough approach and deep understanding of automotive mechanics have earned her praise from clients and peers alike, with many lauding her as a trusted authority in Kenya’s car inspection industry. Whether you’re buying a used vehicle or need a detailed assessment, Joan’s expertise—honed through hands-on experience and training with industry leaders like Precision Auto KE—guarantees quality and reliability.
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Trophy /> Off-Road Warrior</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                    When she’s not under the hood, Joan is out conquering Kenya’s toughest off-road challenges. A self-proclaimed “mud-loving Kenyan,” she takes on rugged terrains with her Japanese-engineered vehicles, fearlessly competing against the best in the field. Her victories in off-road challenges showcase her skill, determination, and love for adventure. Joan’s passion for off-roading isn’t just about the thrill—it’s about pushing boundaries, defying expectations, and inspiring others to embrace their inner strength.
                    </p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><HeartHandshake /> Advocate for Justice and Community</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                    Joan’s drive extends beyond the garage and the trails. A fierce advocate for what’s right, she uses her platform to fight for fairness and support those in need. In August 2025, she challenged a fellow off-road enthusiast to a dare, pledging to sponsor a needy student’s college or university education—a testament to her commitment to giving back. Her work with Precision Auto KE and her growing team of inspectors also reflects her dedication to empowering others through mentorship and opportunity. Joan’s heart for community shines through in her actions, making her a role model for aspiring professionals and adventurers alike.
                    </p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Rocket /> A Vision for the Future</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                    With dreams as big as the Kenyan skies, Joan envisions a future where AI robots roam Mars—a nod to her forward-thinking mindset and boundless imagination. Closer to home, she’s committed to expanding her impact, whether through delivering top-notch vehicle inspections, dominating off-road challenges, or uplifting her community. Her mantra, “Do you see brighter days ahead?” reflects her optimism and drive to create a better future for herself and those she serves.
                    </p>
                </CardContent>
            </Card>
          </div>
          <div className="md:col-span-1">
            <Card>
              <CardContent className="p-6">
                <Image
                  src="https://pbs.twimg.com/profile_images/1823792718734086145/HRQ4MIWy_400x400.jpg"
                  alt="Joan of 4Real.KE"
                  data-ai-hint="woman portrait"
                  width={400}
                  height={400}
                  className="rounded-md object-cover w-full h-auto"
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Why Choose Joan Section */}
        <section className="mt-24">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">Why Choose 4Real.KE?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {values.map((value) => (
              <Card key={value.title} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary text-primary-foreground rounded-full p-4">
                    <value.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mt-2">{value.title}</h3>
                <p className="text-muted-foreground mt-2">{value.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
