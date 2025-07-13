"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, ShoppingCart, Grip } from "lucide-react";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#", label: "Features" },
  { href: "#", label: "Pricing" },
  { href: "#", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Grip className="h-6 w-6" />
            <span className="font-bold text-lg">Monexo</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
             <Link
                href="#"
                className="transition-colors hover:text-foreground flex items-center gap-1"
              >
                Pages <ChevronDown className="h-4 w-4" />
              </Link>
          </nav>
          <div className="flex items-center justify-end space-x-4">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Cart</span>
            </Button>
            <Button className="bg-gradient-to-r from-pink-500 to-orange-400 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
