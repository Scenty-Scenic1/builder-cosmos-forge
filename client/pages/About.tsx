import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

const WA_URL =
  "https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services";

export default function About() {
  useEffect(() => {
    document.title = "About | Aggies Cleaning and Laundry";
  }, []);

  return (
    <div className="bg-white">
      {/* Centered logo */}
      <section className="container flex justify-center py-8 md:py-10">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F29862585364b4a13ae75e8e08e883167?format=webp&width=800"
          alt="Aggies Cleaning & Laundry logo"
          className="h-24 w-24 md:h-32 md:w-32 object-contain"
          width={128}
          height={128}
          loading="eager"
        />
      </section>
      {/* Hero */}
      <section className="container max-w-4xl py-12 md:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          About Aggies Cleaning and Laundry
        </h1>
        <div className="mt-6 text-center md:text-left">
          <div className="text-6xl font-extrabold text-primary">5+</div>
          <p className="mt-2 text-lg">Years of Excellence in Cleaning</p>
        </div>
        <p className="mt-6 text-lg leading-relaxed text-black">
          At Aggies Cleaning and Laundry, we are committed to delivering our
          valued customers a personalised and exceptional service. Our
          commitment is to maintain the highest standards of cleanliness and
          care in every garment and space we touch. We strive with enthusiasm
          and proficiency to make the chore of laundry and cleaning a smooth
          experience, enriching the lives of our customers with excellent
          service.
        </p>

        {/* Stats */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="text-4xl font-extrabold text-primary">100 %</div>
            <p className="mt-1 text-sm">Customer Satisfaction Rate</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="text-4xl font-extrabold text-primary">800 +</div>
            <p className="mt-1 text-sm">Homes and Businesses Serviced</p>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Experience the Convenience of Our Laundry Services Today
          </h2>
          <p className="mt-4 text-muted-foreground">
            Let Aggies Cleaning and Laundry take care of your laundry needs with
            our comprehensive services. We offer washing, drying, folding, and
            ironing to ensure your clothes are always fresh and ready to wear.
            Save time and enjoy perfectly laundered items with our professional
            touch.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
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
              Designed to save you time and hassle—from washing to folding—your
              clothes returned clean and neatly organised.
            </p>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  Learn More
                </a>
              </Button>
            </div>
          </article>

          {/* Card 2 */}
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
              Get perfectly pressed clothes with our advanced techniques. We
              remove wrinkles and keep garments looking crisp and polished.
            </p>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  Learn More
                </a>
              </Button>
            </div>
          </article>

          {/* Card 3 */}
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
              Enjoy the ultimate convenience. We’ll pick up your laundry and
              deliver it back fresh, folded, and on time.
            </p>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  Learn More
                </a>
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Team photo */}
      <section className="container py-8 md:py-12">
        <figure className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2Fc95bbc4101d34f9fa1910f3461e83a72?format=webp&width=1200"
            alt="Aggies Cleaning and Laundry team"
            className="h-auto w-full object-cover"
            loading="lazy"
            width={1200}
            height={900}
          />
          <figcaption className="p-6 text-center text-xl md:text-2xl font-bold text-black leading-snug">
            Our dedicated team of professionals ready to provide excellent service.
          </figcaption>
        </figure>
      </section>

      {/* Testimonials */}
      <section className="container py-12 md:py-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          What Our Customers Say
        </h2>
        <p className="mt-2 text-muted-foreground">
          Read what satisfied clients have to say about our cleaning and laundry
          services.
        </p>
        <div className="mt-8 space-y-8">
          <Testimonial
            quote="Aggies Cleaning and Laundry exceeded my expectations! Their team was professional, thorough, and friendly. My home has never looked cleaner, and I highly recommend their services to anyone seeking reliable cleaning solutions."
            name="Jabulile"
            title="Homeowner"
          />
          <Testimonial
            quote="I am thoroughly impressed with Aggies Cleaning and Laundry. Their attention to detail and commitment to quality are unmatched. I will definitely use their services again and recommend them to friends and family."
            name="John"
            title="Business Owner"
          />
          <Testimonial
            quote="The laundry service at Aggies Cleaning and Laundry is fantastic! They handle my linens and clothes with care, delivering everything fresh, folded, and on time. Their professionalism makes my busy life much easier."
            name="Derusha"
            title="Busy Professional"
          />
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="bg-slate-50 py-12 md:py-16">
        <div className="container flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Have questions?</h3>
            <p className="mt-1 text-muted-foreground">Chat with us on WhatsApp and get instant help.</p>
          </div>
          <Button asChild size="lg">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}

function Testimonial({ quote, name, title }: { quote: string; name: string; title: string }) {
  return (
    <figure className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex items-center gap-1 text-primary" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-3 text-base text-black">{quote}</blockquote>
      <figcaption className="mt-4 text-sm">
        <div className="font-semibold text-black">{name}</div>
        <div className="text-muted-foreground">{title}</div>
      </figcaption>
    </figure>
  );
}
