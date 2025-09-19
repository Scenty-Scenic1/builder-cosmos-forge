import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold">Aggies Cleaning and Laundry</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Professional domestic cleaning, laundry and ironing services. Reliable, friendly and local.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-primary" to="/">Home</Link></li>
            <li><Link className="hover:text-primary" to="/about">About</Link></li>
            <li><Link className="hover:text-primary" to="/services">Services</Link></li>
            <li><Link className="hover:text-primary" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="tel:+1234567890" className="hover:text-primary">+1 (234) 567-890</a></li>
            <li><a href="mailto:hello@aggiescleaning.com" className="hover:text-primary">hello@aggiescleaning.com</a></li>
            <li>123 Clean Street, Fresh Town</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Follow</h4>
          <div className="mt-3 flex gap-3 text-muted-foreground">
            <a aria-label="Facebook" className="hover:text-primary" href="#"><Facebook className="h-5 w-5" /></a>
            <a aria-label="Instagram" className="hover:text-primary" href="#"><Instagram className="h-5 w-5" /></a>
            <a aria-label="Twitter" className="hover:text-primary" href="#"><Twitter className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Aggies Cleaning and Laundry. All rights reserved.
      </div>
    </footer>
  );
}
