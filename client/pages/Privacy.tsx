import { useEffect } from "react";

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy Policy | Aggies Cleaning and Laundry";
  }, []);

  return (
    <div className="bg-white">
      <section className="container max-w-3xl py-12 md:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Effective Date: October 26, 2020
        </p>
        <p className="mt-6 text-black">
          This Privacy Policy describes how Aggies Cleaning and Laundry
          collects, uses, and protects your personal information.
        </p>

        <div className="mt-8 space-y-6 text-black">
          <section>
            <h2 className="text-xl font-bold">1. Information We Collect</h2>
            <p className="mt-2 text-muted-foreground">
              We may collect information such as your name, contact information,
              service requests, and payment details. This information is
              collected to provide you with our services and to improve our
              business operations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">
              2. How We Use Your Information
            </h2>
            <p className="mt-2 text-muted-foreground">
              We use your information to fulfill your service requests,
              communicate with you about your orders, and improve our services.
              We do not share your information with third parties except as
              necessary to fulfill your requests or as required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">3. Security</h2>
            <p className="mt-2 text-muted-foreground">
              We implement reasonable security measures to protect your personal
              information from unauthorized access, use, or disclosure. However,
              no method of transmission over the internet or electronic storage
              is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">4. Your Rights</h2>
            <p className="mt-2 text-muted-foreground">
              You have the right to access, correct, and delete your personal
              information. Please contact us to exercise these rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">5. Changes to this Policy</h2>
            <p className="mt-2 text-muted-foreground">
              We may update this Privacy Policy from time to time. We will post
              any changes on this page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">6. Contact Us</h2>
            <p className="mt-2 text-muted-foreground">
              For any questions or concerns regarding this Privacy Policy,
              please contact us at:
            </p>
            <ul className="mt-2 list-inside list-disc text-muted-foreground">
              <li>Phone: 064 577 6120</li>
              <li>Email: agnesmataruse@yahoo.com</li>
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}
