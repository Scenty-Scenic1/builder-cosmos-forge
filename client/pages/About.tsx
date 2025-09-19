import Placeholder from "@/components/site/Placeholder";
import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    document.title = "About Us | Aggies Cleaning and Laundry";
  }, []);
  return (
    <Placeholder
      title="About Aggies Cleaning and Laundry"
      description="We're preparing a thoughtful story about our mission, values, and the friendly team that powers our service."
    />
  );
}
