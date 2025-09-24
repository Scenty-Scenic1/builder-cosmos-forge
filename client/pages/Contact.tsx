import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const WA_NUMBER = "27645776120";
const WA_BASE = `https://wa.me/${WA_NUMBER}`;

export default function Contact() {
  useEffect(() => {
    document.title = "Contact | Aggies Cleaning and Laundry";
    const meta = document.querySelector('meta[name="description"]');
    if (meta)
      meta.setAttribute(
        "content",
        "We’re here to help with all your cleaning and laundry needs. Contact Aggies Cleaning and Laundry at +27 64 577 6120 or email agnesmataruse@yahoo.com. Mulbarton, Johannesburg South.",
      );
  }, []);

  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const summary = `New enquiry from ${name}\n\nContact\n- Email: ${email}\n- Phone: ${phone}\n\nService\n- Type: ${service}\n\nMessage\n${message}`;

    setSubmitting(true);

    // Open WhatsApp with prefilled text (new tab)
    const waText = encodeURIComponent(summary);
    window.open(`${WA_BASE}?text=${waText}`, "_blank", "noopener,noreferrer");

    // Trigger email with all details (opens default email app)
    const subject = encodeURIComponent(`Aggies enquiry from ${name}`);
    const body = encodeURIComponent(summary);
    const mailto = `mailto:agnesmataruse@yahoo.com?subject=${subject}&body=${body}`;

    // Give WhatsApp tab a moment to open, then open mail client
    setTimeout(() => {
      window.location.href = mailto;
      setSubmitting(false);
      form.reset();
    }, 300);
  }

  return (
    <section className="container grid gap-10 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Reach Out Today!
        </h1>
        <p className="mt-3 text-black">
          We’re here to help with all your cleaning and laundry needs. Contact
          Aggies Cleaning and Laundry at <strong>+27 64 577 6120</strong> or
          email us at <strong>agnesmataruse@yahoo.com</strong>. Visit us in
          <strong> Johannesburg South (Mulbarton)</strong>. We are committed to
          providing exceptional service and look forward to hearing from you!
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                required
                name="name"
                className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                required
                type="email"
                name="email"
                className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Phone</label>
              <input
                name="phone"
                className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Service</label>
              <select
                name="service"
                className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Domestic Cleaning</option>
                <option>Laundry</option>
                <option>Ironing</option>
                <option>Deep Clean / Move</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              name="message"
              rows={4}
              className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={submitting} className="sm:w-auto">
              {submitting ? "Sending..." : "Send Message (Email + WhatsApp)"}
            </Button>
            <Button asChild variant="outline">
              <a
                href={`${WA_BASE}?text=${encodeURIComponent(
                  "Hi Aggies, I'd like a cleaning quote.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </form>
      </div>

      <div className="space-y-6">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Contact Details</h2>
          <ul className="mt-4 space-y-2 text-sm text-black">
            <li>
              <strong className="text-foreground">Phone:</strong> +27 64 577
              6120
            </li>
            <li>
              <strong className="text-foreground">Email:</strong>{" "}
              agnesmataruse@yahoo.com
            </li>
            <li>
              <strong className="text-foreground">Address:</strong> Mulbarton,
              Johannesburg South
            </li>
            <li>
              <strong className="text-foreground">Hours:</strong> Sun–Fri,
              8:00–18:00
            </li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl">
          <iframe
            title="Mulbarton, Johannesburg South"
            src="https://www.google.com/maps?q=Mulbarton%2C%20Johannesburg%20South&output=embed"
            className="h-64 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
