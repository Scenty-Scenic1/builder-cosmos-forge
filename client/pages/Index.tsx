import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  WashingMachine,
  Shirt,
  Home,
  Check,
  ArrowRight,
} from "lucide-react";

export default function Index() {
  useEffect(() => {
    document.title =
      "Aggies Cleaning and Laundry | Spotless homes. Fresh laundry.";
    const meta = document.querySelector('meta[name="description"]');
    if (meta)
      meta.setAttribute(
        "content",
        "Professional domestic cleaning, laundry and ironing services. Local, reliable, and friendly.",
      );
  }, []);

  const services = [
    {
      icon: <Sparkles className="h-6 w-6 text-primary" />,
      title: "Domestic Cleaning",
      desc: "Regular or one-off cleans to keep your home sparkling.",
    },
    {
      icon: <WashingMachine className="h-6 w-6 text-primary" />,
      title: "Laundry Service",
      desc: "Wash, dry, and fold with care. Fast turnaround.",
    },
    {
      icon: <Shirt className="h-6 w-6 text-primary" />,
      title: "Ironing",
      desc: "Crisp, wrinkle-free clothes delivered to you.",
    },
    {
      icon: <Home className="h-6 w-6 text-primary" />,
      title: "Move-in/Out",
      desc: "Deep cleaning for a fresh start or a perfect handover.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute -left-16 -top-10 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 top-40 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="relative flex justify-center md:justify-start">
              <div className="absolute -z-10 h-56 w-56 md:h-72 md:w-72 rounded-full bg-primary/20 blur-3xl animate-glow-soft" />
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F29862585364b4a13ae75e8e08e883167?format=webp&width=800"
                alt="Aggies Cleaning & Laundry logo"
                className="mb-4 h-28 w-auto md:h-40 lg:h-48 object-contain drop-shadow-xl animate-float-slow"
                width={192}
                height={192}
                loading="eager"
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs text-muted-foreground">
              <span className="inline-flex h-2 w-2 rounded-full bg-secondary" />
              Trusted local cleaners
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Spotless homes.{" "}
              <span className="text-primary">Fresh laundry</span>. Every time.
            </h1>
            <div className="mt-4 max-w-xl text-black">
              <p>
                Aggies Cleaning and Laundry provides reliable, professional
                cleaning, laundry and ironing services for busy households and
                local businesses.
              </p>
              <p className="mt-3">
                Our dedicated team ensures your space is immaculate and
                refreshed. Experience the Aggies difference today!
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a
                  href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">View Services</Link>
              </Button>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted-foreground sm:flex sm:flex-wrap">
              {[
                "Fully insured",
                "Vetted staff",
                "Eco-friendly options",
                "Flexible scheduling",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Fed6daed78c9242529c7b2d429f74bb0e"
                alt="Professional cleaner wiping a kitchen counter"
                className="h-full w-full object-cover"
                loading="eager"
                width={1600}
                height={1200}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right top, rgba(11, 89, 213, 0.1), rgba(0, 0, 0, 0), rgba(53, 141, 100, 0.1))",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-3 text-muted-foreground">
              Tailored cleaning and laundry solutions to fit your life.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  {s.icon}
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <a
                  href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center text-sm font-medium text-primary"
                >
                  Get a quote
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image strip */}
      <section className="py-8">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Fb5d46ddf9fd34e93ab0fa383039558e0?format=webp&width=800",
              "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F4db0b8a76f4a4ef2b65927a511f2ee2a?format=webp",
              "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F487f1a5197b94102b4297b476929f2c5?format=webp",
              "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Fd6fbc702b793445cabbdb117788c7eea",
            ].map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i % 2 === 0 ? "Laundry neatly folded" : "Cleaner at work"}
                className="h-40 w-full rounded-lg object-cover md:h-48"
                loading="lazy"
                width={800}
                height={600}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary py-16 text-white md:py-20">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready for a spotless home?
            </h3>
            <p className="mt-3 text-white/90">
              Book a trusted Aggies professional today and enjoy more free time.
            </p>
          </div>
          <div className="flex items-center gap-3 md:justify-end">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <a
                href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Now
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/70 text-white hover:bg-white/10"
            >
              <Link to="/services">
                <span style={{ color: "rgb(74, 74, 74)" }}>See Services</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
