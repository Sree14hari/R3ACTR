"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Bot } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    },
  };

  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden">
       <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 z-0 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#8085ff] to-[#4c51bf] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>

      <motion.div 
        className="container mx-auto px-4 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm text-primary">
          <Bot className="h-4 w-4 mr-2" />
          <span>AI-Powered Automation is Here</span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="mt-6 font-display text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/70"
        >
          Build, Test, and Deploy <br/> with Unprecedented Speed
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
        >
          R3ACTR is the ultimate command center for modern software teams.
          Streamline your entire development lifecycle, from idea to production,
          with our intelligent, automated platform.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="mt-10 flex items-center justify-center gap-x-6"
        >
          <Button size="lg">
            Get Started Free <ArrowRight className="ml-2" />
          </Button>
          <Button size="lg" variant="outline">
            Request a Demo
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
