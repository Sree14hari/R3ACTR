"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Footer() {
  const socialHover = {
    scale: 1.2,
    transition: { type: "spring", stiffness: 300, damping: 10 },
  };

  return (
    <footer className="relative z-10 border-t border-border/40 bg-background/95 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
            <Link href="/" className="mb-2 flex items-center">
              <Image
                src="/images/rfretr.png"
                alt="R3ACTR Logo"
                width={80}
                height={16}
                priority
                className="dark:invert-0 invert"
              />
            </Link>
            <p className="text-sm text-muted-foreground font-sans">
              &copy; {new Date().getFullYear()} R3ACTR Innovations. All rights reserved.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Link href="https://www.instagram.com/r3actr/?__pwa=1" target="_blank" rel="noopener noreferrer">
              <motion.div whileHover={socialHover}>
                <Button variant="ghost" size="icon">
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </Button>
              </motion.div>
            </Link>
            <Link href="https://www.linkedin.com/company/r3actr-innovations/" target="_blank" rel="noopener noreferrer">
              <motion.div whileHover={socialHover}>
                <Button variant="ghost" size="icon">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
