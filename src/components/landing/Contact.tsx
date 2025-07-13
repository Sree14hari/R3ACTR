"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  const socialHover = {
    scale: 1.2,
    transition: { type: "spring", stiffness: 300, damping: 10 },
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-transparent">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary font-display">
            Get in Touch
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
            Have a project in mind or just want to say hello? We’d love to hear from you.
          </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center gap-6"
        >
          <Link href="mailto:r3actr@gmail.com">
            <Button 
              size="lg" 
              variant="outline"
              className="font-sans text-lg bg-primary/10 hover:bg-primary/20 backdrop-blur-sm"
            >
              <Mail className="mr-2 h-5 w-5" />
              r3actr@gmail.com
            </Button>
          </Link>

          <div className="flex items-center space-x-4">
            <Link href="https://www.instagram.com/r3actr/?__pwa=1" target="_blank" rel="noopener noreferrer">
              <motion.div whileHover={socialHover}>
                <Button variant="ghost" size="icon" className="w-12 h-12 hover:text-primary">
                  <Instagram className="h-7 w-7" />
                  <span className="sr-only">Instagram</span>
                </Button>
              </motion.div>
            </Link>
            <Link href="https://www.linkedin.com/company/r3actr-innovations/" target="_blank" rel="noopener noreferrer">
              <motion.div whileHover={socialHover}>
                <Button variant="ghost" size="icon" className="w-12 h-12 hover:text-primary">
                  <Linkedin className="h-7 w-7" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
