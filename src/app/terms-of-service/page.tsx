
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function TermsOfServicePage() {
  const [date, setDate] = useState('');

  useEffect(() => {
    setDate(new Date().toLocaleDateString());
  }, []);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-full">
                      <FileText className="h-10 w-10" />
                  </div>
              </div>
              <CardTitle className="font-headline text-4xl">Terms of Service</CardTitle>
              <p className="text-muted-foreground">Last Updated: {date}</p>
            </CardHeader>
            <CardContent className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">1. Introduction</h2>
                <p>
                  Welcome to 4Real.KE. These Terms of Service ("Terms") govern your use of our services, including Pre-Purchase Inspections (PPI), and our website, including the purchase of merchandise. By accessing or using our services, you agree to be bound by these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">2. Pre-Purchase Inspection (PPI) Services</h2>
                <div className="space-y-4">
                    <p>
                        <strong>Scope of Inspection:</strong> Our PPI is a visual and functional assessment of a vehicle's condition at a specific point in time. It includes a bumper-to-bumper check, road test, and system diagnostics. The purpose is to identify existing defects and potential issues but is not a guarantee against future failures.
                    </p>
                    <p>
                        <strong>Client’s Responsibility:</strong> You must ensure you have the legal authority to allow the inspection of the vehicle. You are responsible for providing accurate information about the vehicle and its location.
                    </p>
                     <p>
                        <strong>Our Responsibility:</strong> We will perform the inspection to the best of our ability and provide a detailed report of our findings. Our report is based on the condition of the vehicle as observed on the inspection date.
                    </p>
                    <p>
                        <strong>Limitations:</strong> A PPI is not a dismantling inspection. We cannot inspect internal components of the engine, transmission, or other sealed units without taking them apart, which is outside the scope of this service. The inspection does not guarantee the vehicle will pass any state or official inspection.
                    </p>
                     <p>
                        <strong>Liability:</strong> Our liability is limited to the fee paid for the inspection service. We are not liable for any undiscovered or latent defects, or for any repairs or costs associated with the vehicle after the purchase. The decision to purchase the vehicle rests solely with you, the client.
                    </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">3. Merchandise & Shop</h2>
                 <div className="space-y-4">
                    <p>
                        All sales of merchandise from our shop are subject to our Shipping Policy. Prices are as listed on the website and are subject to change. We reserve the right to refuse or cancel any order.
                    </p>
                 </div>
              </section>
              
              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">4. General Provisions</h2>
                <div className="space-y-4">
                    <p>
                       <strong>Governing Law:</strong> These Terms shall be governed by the laws of Kenya.
                    </p>
                    <p>
                       <strong>Changes to Terms:</strong> We reserve the right to modify these terms at any time. We will notify users of any changes by posting the new terms on this site.
                    </p>
                     <p>
                       <strong>Contact:</strong> For any questions about these Terms, please contact us at <a href="mailto:contact@4real.ke" className="text-primary hover:underline">contact@4real.ke</a>.
                    </p>
                </div>
              </section>

              <div className="pt-6 text-center text-sm">
                <p>This is a summary of our terms. It is not a legally binding document. Please consult a legal professional for advice.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
