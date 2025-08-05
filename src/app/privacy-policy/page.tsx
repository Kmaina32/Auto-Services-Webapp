
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function PrivacyPolicyPage() {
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
                      <ShieldCheck className="h-10 w-10" />
                  </div>
              </div>
              <CardTitle className="font-headline text-4xl">Privacy Policy</CardTitle>
              <p className="text-muted-foreground">Last Updated: {date}</p>
            </CardHeader>
            <CardContent className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">1. Introduction</h2>
                <p>
                  4Real.KE ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">2. Information We Collect</h2>
                <p>
                  We may collect personal information from you in a variety of ways, including:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2">
                  <li>
                    <strong>Personal Data:</strong> When you book an inspection, contact us, or purchase merchandise, you may provide us with personal information such as your name, email address, phone number, location, and vehicle details.
                  </li>
                  <li>
                    <strong>Derivative Data:</strong> Our servers automatically collect information when you access the site, such as your IP address, browser type, operating system, and pages you have viewed directly before and after accessing the site.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">3. Use of Your Information</h2>
                <p>
                  Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:
                </p>
                 <ul className="list-disc list-inside space-y-2 mt-2">
                  <li>Fulfill and manage bookings and orders.</li>
                  <li>Communicate with you regarding your account or orders.</li>
                  <li>Respond to your inquiries and offer customer support.</li>
                  <li>Improve our website and services.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">4. Disclosure of Your Information</h2>
                <p>
                  We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">5. Security of Your Information</h2>
                <p>
                  We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
                </p>
              </section>

               <section>
                <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">6. Contact Us</h2>
                <p>
                  If you have questions or comments about this Privacy Policy, please contact us at: <a href="mailto:contact@4real.ke" className="text-primary hover:underline">contact@4real.ke</a>
                </p>
              </section>
               <div className="pt-6 text-center text-sm">
                <p>This is a summary of our privacy policy. It is not a legally binding document. Please consult a legal professional for advice.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
