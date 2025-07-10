import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

const socialLinks = [
  { name: "GitHub", icon: <Github />, href: "#" },
  { name: "Twitter", icon: <Twitter />, href: "#" },
  { name: "LinkedIn", icon: <Linkedin />, href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <Link href="/" className="font-headline text-lg font-bold text-glow animate-pulse">
            R3CTR
          </Link>
        </div>
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          {socialLinks.map((link) => (
            <Link key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-300">
              {link.icon}
              <span className="sr-only">{link.name}</span>
            </Link>
          ))}
        </div>
        <div className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} R3CTRLand. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
