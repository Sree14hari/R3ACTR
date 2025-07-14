"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Menu, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useTheme } from "next-themes";

const navLinks = [
  { href: "/#overview", label: "Overview" },
  { href: "/#members", label: "Founders" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

export default function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);

  const closeSheet = () => setSheetOpen(false);

  const socialHover = {
    scale: 1.2,
    transition: { type: "spring", stiffness: 300, damping: 10 },
  };

  const navItemHover = {
    y: -2,
    transition: { type: "spring", stiffness: 300 },
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/rfretr.png"
              alt="R3ACTR Logo"
              width={80}
              height={16}
              priority
              className="dark:invert-0 invert"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                whileHover={navItemHover}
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
            <div className="hidden md:flex items-center space-x-2">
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
            <ThemeToggle />
            <div className="md:hidden">
              <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <SheetHeader>
                    <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-4 py-8">
                  <Link href="/" className="mb-4 flex items-center">
                    <Image
                      src="/images/rfretr.png"
                      alt="R3ACTR Logo"
                      width={80}
                      height={16}
                      priority
                      className="dark:invert-0 invert"
                    />
                  </Link>
                  <nav className="flex flex-col items-start gap-6 text-lg font-medium">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="transition-colors hover:text-foreground"
                        onClick={closeSheet}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
