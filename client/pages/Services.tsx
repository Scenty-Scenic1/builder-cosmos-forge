import Placeholder from "@/components/site/Placeholder";
import { useEffect } from "react";

export default function Services() {
  useEffect(() => {
    document.title = "Services | Aggies Cleaning and Laundry";
  }, []);
  return (
    <Placeholder
      title="Our Services"
      description="We're assembling a complete catalogue of our domestic cleaning, laundry, ironing and deep clean services."
    />
  );
}
