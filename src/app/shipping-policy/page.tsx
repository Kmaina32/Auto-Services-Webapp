
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ShippingPolicyPage() {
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
                      <Truck className="h-10 w-10" />
                  </div>
              </div>
              <CardTitle className="font-headline text-4xl">Shipping Policy</CardTitle>
               <p className="text-muted-foreground">Last Updated: {date}</p>
            </CardHeader>
            <CardContent className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">1. Order Processing</h2>
                <p>
                  All merchandise orders are processed within 1-3 business days. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">2. Shipping Rates & Delivery Estimates</h2>
                <p>
                  Shipping charges for your order will be calculated and displayed at checkout. We offer nationwide delivery across Kenya.
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2">
                  <li><strong>Standard Shipping:</strong> Estimated delivery time is 2-4 business days.</li>
                  <li>Delivery delays can occasionally occur.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">3. Shipment Confirmation & Order Tracking</h2>
                <p>
                  You will receive a Shipment Confirmation email once your order has shipped, containing your tracking number(s). The tracking number will be active within 24 hours.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">4. Damages</h2>
                <p>
                  4Real.KE is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact the shipment carrier to file a claim. Please save all packaging materials and damaged goods before filing a claim.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">5. Returns Policy</h2>
                 <p>
                  Our Return & Refund Policy provides detailed information about options and procedures for returning your order. We currently do not offer returns or exchanges, but please contact us if you have an issue with your order.
                </p>
              </section>
               <div className="pt-6 text-center text-sm">
                <p>This is a summary of our shipping policy. It is not a legally binding document. Please consult a legal professional for advice.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
