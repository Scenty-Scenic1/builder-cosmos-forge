import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, WashingMachine, Shirt, Truck, Sparkles } from "lucide-react";

const WA_URL =
  "https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20laundry%20quote";

export default function Laundry() {
  useEffect(() => {
    document.title = "Laundry Services | Aggies";
  }, []);

  const cards = [
    {
      title: "Wash & Fold",
      desc: "We wash, dry, and fold your laundry with care.",
      icon: <WashingMachine className="h-5 w-5 text-primary" />,
      img: "https://images.unsplash.com/photo-1581579188871-45ea61f2a0c8?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Ironing",
      desc: "Crisp, wrinkle-free garments ready to wear.",
      icon: <Shirt className="h-5 w-5 text-primary" />,
      img: "https://images.unsplash.com/photo-1595611661526-c0bd2c1c4368?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Pickup & Delivery",
      desc: "Door-to-door convenience on your schedule.",
      icon: <Truck className="h-5 w-5 text-primary" />,
      img: "https://images.unsplash.com/photo-1584345605863-c977a8f05412?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Delicates Care",
      desc: "Gentle handling and special care for delicate items.",
      icon: <Sparkles className="h-5 w-5 text-primary" />,
      img: "https://images.unsplash.com/photo-1582001173015-9e120a0f2d24?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-white">
      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Laundry Services</h1>
          <p className="mt-3 text-muted-foreground">Fast, reliable, and handled with care—let us do the laundry.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <article key={c.title} className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="overflow-hidden rounded-lg">
                <img src={c.img} alt={c.title} className="h-40 w-full object-cover md:h-48" loading="lazy" width={1200} height={800} />
              </div>
              <div className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">{c.icon}</div>
              <h3 className="mt-2 text-base font-semibold md:text-lg">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <div className="mt-4 flex gap-2">
                <Button asChild size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></Button>
                <Button asChild variant="outline" size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">Book <ArrowRight className="h-4 w-4" /></a></Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
