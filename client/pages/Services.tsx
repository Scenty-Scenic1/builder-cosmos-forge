import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Home, Building2, WashingMachine, Shirt, Truck } from "lucide-react";

const WA_URL =
  "https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services";

export default function Services() {
  useEffect(() => {
    document.title = "Services | Aggies Cleaning and Laundry";
  }, []);

  return (
    <div className="bg-white">
      {/* Moved Laundry Convenience Section */}
      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Experience the Convenience of Our Laundry Services Today
          </h2>
          <p className="mt-4 text-muted-foreground">
            Let Aggies Cleaning and Laundry take care of your laundry needs with our comprehensive services. We offer washing, drying, folding, and ironing to ensure your clothes are always fresh and ready to wear. Save time and enjoy perfectly laundered items with our professional touch.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F93cead626b3f446aa4648385d82d7002?format=webp&width=1200"
                alt="Fresh folded towels"
                className="h-48 w-full object-cover"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Wash and Fold Service</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Designed to save you time and hassle—from washing to folding—your clothes returned clean and neatly organised.
            </p>
            <div className="mt-4 flex gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link to="/services/laundry" className="inline-flex items-center gap-1">Explore <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </article>

          <article className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F7fccebe2b15d405187975ed759b961c5?format=webp&width=800"
                alt="Steam iron on ironing board"
                className="h-48 w-full object-cover"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Professional Ironing Services</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Get perfectly pressed clothes with our advanced techniques. We remove wrinkles and keep garments looking crisp and polished.
            </p>
            <div className="mt-4 flex gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link to="/services/laundry" className="inline-flex items-center gap-1">Explore <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </article>

          <article className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1512303293643-6f7c2d07a6ec?q=80&w=1200&auto=format&fit=crop"
                alt="Pickup and delivery van"
                className="h-48 w-full object-cover"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Pickup and Delivery</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Enjoy the ultimate convenience. We’ll pick up your laundry and deliver it back fresh, folded, and on time.
            </p>
            <div className="mt-4 flex gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link to="/services/laundry" className="inline-flex items-center gap-1">Explore <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Cleaning Services (3 services) */}
      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Cleaning Services</h2>
            <p className="mt-3 text-muted-foreground">Professional cleaning tailored to homes and businesses.</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1598214886806-c87b84b7078a?q=80&w=1200&auto=format&fit=crop"
                  alt="Domestic cleaning in living room"
                  className="h-40 w-full object-cover md:h-48"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="mt-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Domestic Cleaning</h3>
              <p className="mt-2 text-sm text-muted-foreground">Regular, weekly, or fortnightly cleaning to keep your home sparkling.</p>
              <div className="mt-4 flex gap-2">
                <Button asChild size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></Button>
                <Button asChild variant="outline" size="sm"><Link to="/services/cleaning">Details</Link></Button>
              </div>
            </article>
            <article className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1581579188871-6c8b6bbc1940?q=80&w=1200&auto=format&fit=crop"
                  alt="Deep cleaning kitchen surfaces"
                  className="h-40 w-full object-cover md:h-48"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="mt-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Deep Clean</h3>
              <p className="mt-2 text-sm text-muted-foreground">Top-to-bottom intensive clean for kitchens, bathrooms, and more.</p>
              <div className="mt-4 flex gap-2">
                <Button asChild size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></Button>
                <Button asChild variant="outline" size="sm"><Link to="/services/cleaning">Details</Link></Button>
              </div>
            </article>
            <article className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1505692794403-34d4982fbf50?q=80&w=1200&auto=format&fit=crop"
                  alt="Move-in move-out cleaning in empty room"
                  className="h-40 w-full object-cover md:h-48"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
              <div className="mt-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Home className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Move-in/Out</h3>
              <p className="mt-2 text-sm text-muted-foreground">Detailed clean to prepare or hand over a property in pristine condition.</p>
              <div className="mt-4 flex gap-2">
                <Button asChild size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></Button>
                <Button asChild variant="outline" size="sm"><Link to="/services/cleaning">Details</Link></Button>
              </div>
            </article>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg"><Link to="/services/cleaning" className="inline-flex items-center gap-2">Explore Cleaning <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="outline" size="lg"><Link to="/services/laundry" className="inline-flex items-center gap-2">Explore Laundry <ArrowRight className="h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>

      {/* Quick links banner */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground"><WashingMachine className="h-4 w-4" /> Laundry</div>
            <h3 className="mt-2 text-xl font-bold">Laundry Packages</h3>
            <p className="mt-1 text-muted-foreground">From wash & fold to ironing, choose the package that suits you.</p>
            <div className="mt-4 flex gap-2">
              <Button asChild size="sm"><Link to="/services/laundry">View Laundry</Link></Button>
              <Button asChild variant="outline" size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></Button>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Building2 className="h-4 w-4" /> Cleaning</div>
            <h3 className="mt-2 text-xl font-bold">Cleaning Packages</h3>
            <p className="mt-1 text-muted-foreground">Home or office, regular or deep cleans—we’ve got you covered.</p>
            <div className="mt-4 flex gap-2">
              <Button asChild size="sm"><Link to="/services/cleaning">View Cleaning</Link></Button>
              <Button asChild variant="outline" size="sm"><a href={WA_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
