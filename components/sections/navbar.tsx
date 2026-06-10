"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { salon } from "@/lib/salon-config";

const navLinks = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#preise", label: "Preise" },
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#galerie", label: "Galerie" },
  { href: "#bewertungen", label: "Bewertungen" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Hintergrund der Navbar einblenden, sobald gescrollt wird
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav className="container flex h-20 items-center justify-between">
        <Link href="#hero" className="flex flex-col leading-none">
          <span className="font-serif text-xl font-semibold tracking-tight">
            {salon.name}
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
            {salon.tagline}
          </span>
        </Link>

        {/* Desktop-Navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="gold" size="sm">
            <Link href="#termin">Termin anfragen</Link>
          </Button>
        </div>

        {/* Mobile-Toggle */}
        <button
          className="lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü öffnen"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile-Menü */}
      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-3 text-base font-medium hover:bg-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2">
              <Button asChild variant="gold">
                <Link href="#termin" onClick={() => setOpen(false)}>
                  Termin anfragen
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={`tel:${salon.phone.replace(/\s/g, "")}`}>
                  <Phone className="mr-1 h-4 w-4" /> Jetzt anrufen
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
