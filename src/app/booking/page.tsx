import { BookingForm } from './components/booking-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const features = [
  'Comprehensive bumper-to-bumper inspection.',
  'Detailed report with photos and recommendations.',
  'Road test and system diagnostics.',
  'Peace of mind before your big purchase.',
];

export default function BookingPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Book a Pre-Purchase Inspection (PPI)</CardTitle>
              <CardDescription>Secure your investment. Get a professional inspection before you buy.</CardDescription>
            </CardHeader>
            <CardContent>
              <BookingForm />
            </CardContent>
          </Card>

          {/* Right Column: Information */}
          <div className="space-y-8">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                 <Image src="https://placehold.co/600x400.png" data-ai-hint="car engine" alt="Mechanic inspecting a car engine" fill className="object-cover"/>
            </div>
            <div>
              <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
                <ShieldCheck className="h-8 w-8 text-primary" />
                Why is a PPI Important?
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A Pre-Purchase Inspection (PPI) is a crucial step when buying a used vehicle. It's a detailed assessment by a qualified professional to determine the cosmetic, mechanical, and safety condition of a vehicle before you commit to buying it. A PPI can uncover hidden problems, save you from costly repairs down the road, and give you bargaining power.
              </p>
            </div>
            <div>
              <h3 className="font-headline text-xl font-bold">What's Included?</h3>
              <ul className="mt-4 space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
