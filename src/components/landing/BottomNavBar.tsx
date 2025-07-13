"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutGrid, Users, Briefcase, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#overview", label: "Overview", icon: LayoutGrid },
  { href: "/#members", label: "Founders", icon: Users },
  { href: "/projects", label: "Projects", icon: Briefcase },
  { href: "/#contact", label: "Contact", icon: Mail },
];

export default function BottomNavBar() {
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    // For hash links on the homepage, check if the path is the root.
    if (href.includes("#")) {
      return pathname === '/';
    }
    // For direct links like /projects, check for an exact match.
    return pathname === href;
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
    >
      <div className="bg-background/80 backdrop-blur-lg border-t border-border/40">
        <nav className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.div>
  );
}
