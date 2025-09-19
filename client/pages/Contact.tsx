import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact | Aggies Cleaning and Laundry";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Contact Aggies Cleaning and Laundry for bookings and quotes. Phone, email, address and a quick contact form.");
  }, []);

  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      alert("Thanks! We'll get back to you shortly.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  }

  return (
    <section className="container grid gap-10 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Get in touch</h1>
        <p className="mt-3 text-muted-foreground">
          Tell us about your needs and we'll provide a fast, no-obligation quote.
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input required name="name" className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input required type="email" name="email" className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-primary" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Phone</label>
              <input name="phone" className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium">Service</label>
              <select name="service" className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-primary">
                <option>Domestic Cleaning</option>
                <option>Laundry</option>
                <option>Ironing</option>
                <option>Deep Clean / Move</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea name="message" rows={4} className="mt-1 w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
            {submitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>

      <div className="space-y-6">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Contact Details</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><strong className="text-foreground">Phone:</strong> +1 (234) 567-890</li>
            <li><strong className="text-foreground">Email:</strong> hello@aggiescleaning.com</li>
            <li><strong className="text-foreground">Address:</strong> 123 Clean Street, Fresh Town</li>
            <li><strong className="text-foreground">Hours:</strong> Mon–Sat, 8:00–18:00</li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1400&auto=format&fit=crop"
            alt="Laundry baskets and clean towels"
            className="h-64 w-full object-cover"
            loading="lazy"
            width={1400}
            height={900}
          />
        </div>
      </div>
    </section>
  );
}
