"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Instagram, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center">
            <Image
              src="/images/rfretr.png"
              alt="R3ACTR Logo"
              width={80}
              height={16}
              priority
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground flex-1 justify-center">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
              >
                <Link
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="flex items-center justify-end space-x-2">
            <Link href="https://www.instagram.com/r3actr/?__pwa=1" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon">
                    <Instagram className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                </Button>
            </Link>
            <Link href="https://www.linkedin.com/company/r3actr-innovations/" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon">
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
