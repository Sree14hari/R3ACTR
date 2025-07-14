
"use client";

import Link from "next/link";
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

  const navItemHover = {
    y: -3,
    transition: { type: "spring", stiffness: 300, damping: 10 },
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
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors text-muted-foreground hover:text-foreground"
                )}
              >
                <motion.div 
                  className="flex flex-col items-center"
                  whileHover={navItemHover}
                >
                  <Icon className="h-5 w-5 mb-1" />
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.div>
  );
}
