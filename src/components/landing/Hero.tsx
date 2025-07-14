"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        className="container mx-auto px-4 text-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            delay: 0.2,
          }}
          className="font-display text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[8vw] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-zinc-900 via-zinc-700 to-zinc-900 dark:from-zinc-300 dark:via-zinc-400 dark:to-zinc-300 leading-none"
        >
          R3ACTR
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            delay: 0.4,
          }}
          className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-sans"
        >
          Results Through Action, Creativity, Teamwork and Research
        </motion.p>
      </motion.div>
    </section>
  );
}
