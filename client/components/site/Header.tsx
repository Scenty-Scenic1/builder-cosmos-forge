import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/services/cleaning", label: "Cleaning" },
  { to: "/services/laundry", label: "Laundry" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fc256a9fd735b4c8b998f3888060fca06%2F7e079859d8df48cb93de6792c89498b7?format=webp&width=800"
            alt="Aggies Cleaning & Laundry logo"
            className="h-9 w-9 rounded-lg object-contain"
            width={36}
            height={36}
            loading="eager"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold tracking-tight">Aggies</span>
            <span className="text-xs text-muted-foreground -mt-1">
              Cleaning & Laundry
            </span>
          </div>
        </Link>

        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium hover:text-primary ${isActive ? "text-primary" : "text-foreground"}`
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a
              href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a Free Quote
            </a>
          </Button>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-md p-2 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((p) => !p)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t bg-white md:hidden">
          <div className="container flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-2 py-2 text-base ${isActive ? "text-primary" : "text-foreground"}`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Button asChild size="sm" className="mt-2 w-full">
              <a
                href="https://wa.me/27645776120?text=Hi%20Aggies%2C%20I%27d%20like%20a%20cleaning%20quote"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a Free Quote
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
