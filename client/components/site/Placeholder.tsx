import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Placeholder({ title, description }: { title: string; description: string }) {
  return (
    <section className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-muted-foreground">{description}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button asChild>
            <a href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote" target="_blank" rel="noopener noreferrer">Get a Free Quote</a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
