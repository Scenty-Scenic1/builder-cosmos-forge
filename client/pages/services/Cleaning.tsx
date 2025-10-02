import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Home, Building2 } from "lucide-react";

const WA_URL =
  "https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote";

export default function Cleaning() {
  useEffect(() => {
    document.title = "Cleaning Services | Aggies";
  }, []);

  const cards = [
    {
      title: "Regular Domestic Cleaning",
      desc: "Weekly or fortnightly cleans to keep your home immaculate.",
      icon: <Sparkles className="h-5 w-5 text-primary" />,
      img: "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Fc9bbaf1b8991490280cd03cdfbe650a0",
    },
    {
      title: "Deep Cleaning",
      desc: "Intensive top-to-bottom clean for kitchens, bathrooms, and more.",
      icon: <Sparkles className="h-5 w-5 text-primary" />,
      img: "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F1f6bda75c24d447d9d8a8c1c54d95e35?format=webp",
    },
    {
      title: "Move-in/Move-out Cleaning",
      desc: "Detailed clean to prepare or hand over a property in pristine condition.",
      icon: <Home className="h-5 w-5 text-primary" />,
      img: "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Ff4dbecb19438456d9bc8bef30791517c?format=webp",
    },
    {
      title: "Office & Commercial Cleaning",
      desc: "Reliable cleaning for offices, shops, and small businesses.",
      icon: <Building2 className="h-5 w-5 text-primary" />,
      img: "https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Fc72a4eb3243542e6948ad85b469ebd61?format=webp",
    },
  ];

  return (
    <div className="bg-white">
      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Cleaning Services
          </h1>
          <div className="mt-3 text-muted-foreground">
            <p>
              Flexible, friendly, and thorough cleaning tailored to your needs.
            </p>
            <p>
              Services Rates Begin From: <strong>R300</strong>
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <article
              key={c.title}
              className="rounded-2xl border bg-white p-4 shadow-sm"
            >
              <div className="overflow-hidden rounded-lg">
                <img
                  src={c.img}
                  alt={c.title}
                  className={`${i === 0 ? "h-[423px]" : i === 1 ? "h-[293px]" : i === 2 ? "h-[302px]" : "h-[350px]"} w-full object-cover`}
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">
                {c.icon}
              </div>
              <h3 className="mt-2 text-base font-semibold md:text-lg">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <div className="mt-4 flex gap-2">
                <Button asChild size="sm">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                    Get a quote
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    Book <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
