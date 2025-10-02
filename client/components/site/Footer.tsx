import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="text-sm font-semibold text-black">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="text-black hover:text-primary" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="text-black hover:text-primary" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="text-black hover:text-primary" to="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="text-black hover:text-primary" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-black">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-black">
            <li>
              <a
                href="tel:+27645776120"
                className="text-black hover:text-primary"
              >
                +27 64 577 6120
              </a>
            </li>
            <li>
              <a
                href="mailto:agnesmataruse@yahoo.com"
                className="text-black hover:text-primary"
              >
                agnesmataruse@yahoo.com
              </a>
            </li>
            <li>Mulbarton, Johannesburg South</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-black">Legal</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="text-black hover:text-primary" to="/privacy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="text-black hover:text-primary" to="/terms">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-black">Connect</h4>
          <div className="mt-3 flex gap-3 text-black">
            <a
              aria-label="WhatsApp"
              className="text-black hover:text-primary"
              href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F1a559633eb18416a9f87c876c4d2bdb6?format=webp&width=800"
                alt="WhatsApp"
                className="h-5 w-5 object-contain"
                width={20}
                height={20}
                loading="lazy"
              />
            </a>
            <a
              aria-label="Email"
              className="text-black hover:text-primary"
              href="mailto:agnesmataruse@yahoo.com?subject=Service%20Enquiry"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-black">
        © {new Date().getFullYear()} Aggies Cleaning and Laundry. All rights
        reserved.
      </div>
    </footer>
  );
}
