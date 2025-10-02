import { useEffect } from "react";

export default function Terms() {
  useEffect(() => {
    document.title = "Terms and Conditions | Aggies Cleaning and Laundry";
  }, []);

  return (
    <div className="bg-white">
      <section className="container max-w-3xl py-12 md:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Effective Date: October 26, 2020
        </p>
        <p className="mt-6 text-black">
          These Terms and Conditions govern your use of the services provided by
          Aggies Cleaning and Laundry. By engaging our services, you agree to be
          bound by these Terms and Conditions.
        </p>

        <div className="mt-8 space-y-6 text-black">
          <section>
            <h2 className="text-xl font-bold">1. Acceptance of Services</h2>
            <p className="mt-2 text-muted-foreground">
              Aggies Cleaning and Laundry will provide cleaning and laundry
              services as outlined in the Client Agreement. We reserve the right
              to refuse service at our discretion.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">2. Payment Terms</h2>
            <p className="mt-2 text-muted-foreground">
              Payment is due upon completion of services, unless otherwise
              agreed upon in writing. Accepted payment methods include EFT
              (unless other agreements have been made). Late payments may incur
              additional fees as specified in the Client Agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">3. Cancellation Policy</h2>
            <p className="mt-2 text-muted-foreground">
              Cancellations must be made in writing. Cancellation terms vary
              depending on the service and are detailed in the Client Agreement.
              Failure to cancel in accordance with the policy may result in
              applicable charges.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">4. Liability</h2>
            <p className="mt-2 text-muted-foreground">
              Aggies Cleaning and Laundry will take all reasonable care to
              protect your property while providing our services. However, we
              are not responsible for any damage to property that is not
              directly caused by our negligence, nor are we liable for
              unforeseen circumstances beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">5. Governing Law</h2>
            <p className="mt-2 text-muted-foreground">
              These Terms and Conditions are governed by and construed in
              accordance with the laws of the Republic of South Africa. Any
              disputes arising in connection with these Terms and Conditions
              shall be subject to the exclusive jurisdiction of the courts of
              Gauteng.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">6. Client Agreement</h2>
            <p className="mt-2 text-muted-foreground">
              A separate Client Agreement will outline the specific details of
              each service, including pricing, scheduling, and any other
              relevant information. Please review the Client Agreement carefully
              before engaging our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold">7. Contact Us</h2>
            <p className="mt-2 text-muted-foreground">
              For any questions or concerns regarding these Terms and
              Conditions, please contact us at:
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
