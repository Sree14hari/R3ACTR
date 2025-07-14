"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Code2, Smartphone, Palette } from "lucide-react";

const services = [
  {
    title: "AI & Machine Learning",
    description: "Building intelligent systems with machine learning models and AI automation.",
    icon: BrainCircuit,
  },
  {
    title: "Full Stack Development",
    description: "End-to-end web applications with modern frameworks and scalable architecture.",
    icon: Code2,
  },
  {
    title: "Mobile Development",
    description: "Cross-platform mobile apps with native performance and smooth UX.",
    icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    description: "User-centered design that prioritizes usability and aesthetic appeal.",
    icon: Palette,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const hoverEffect = {
  y: -5,
  transition: { type: "spring", stiffness: 300, damping: 10 },
};

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="relative py-20 sm:py-32 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary font-display">
            What We Do
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
            We specialize in cutting-edge technology solutions that make a real difference.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                whileHover={hoverEffect}
              >
                <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20 backdrop-blur-sm flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <Icon className="w-8 h-8 text-primary" />
                      <CardTitle className="text-xl font-display">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground font-sans text-sm">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
