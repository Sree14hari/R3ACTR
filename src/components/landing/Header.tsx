"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const navLinks = [
  { href: "#", label: "Products" },
  { href: "#", label: "Solutions" },
  { href: "#", label: "Customer" },
  { href: "#", label: "Pricing" },
  { href: "#", label: "Resources" },
];

const topNavLinks = [
    { href: "#", label: "RILLCUY" },
    { href: "#", label: "TRUKAHH" },
    { href: "#", label: "ASELII" },
    { href: "#", label: "KOCKGMG" },
    { href: "#", label: "MDITURU" },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="hidden md:flex justify-end items-center h-10 border-b border-white/10">
            <nav className="flex items-center gap-6 text-xs text-white/50">
                {topNavLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                    </Link>
                ))}
            </nav>
        </div>
        <div className="flex h-20 items-center">
            <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
                <span className="font-bold text-2xl">AI.<span className="text-primary">MAN</span></span>
            </Link>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm flex-1">
                {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                    {link.label}
                </Link>
                ))}
            </nav>
            <div className="flex flex-1 items-center justify-end space-x-2">
            <Button variant="link" className="text-white">
                Register Now <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            </div>
        </div>
      </div>
    </header>
  );
}
