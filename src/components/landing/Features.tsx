"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Code, Share2, Component, GitBranch, Bot } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Zap />,
    title: "Instantaneous Builds",
    description: "Go from commit to live preview in seconds. Our hyper-efficient pipeline compiles and deploys your code at light speed.",
  },
  {
    icon: <Code />,
    title: "AI-Powered Code Review",
    description: "Let our AI-assistant review your pull requests, catching bugs and style issues before they ever hit production.",
  },
  {
    icon: <Share2 />,
    title: "Collaborative Environments",
    description: "Spin up isolated, shareable cloud environments for every feature branch. Perfect for QA, design reviews, and demos.",
  },
  {
    icon: <Component />,
    title: "Reusable Component Library",
    description: "Build faster with a shared library of your team's components. R3ACTR automatically versions and distributes them.",
  },
  {
    icon: <GitBranch />,
    title: "Automated Git-Ops",
    description: "Connect your Git provider and let R3ACTR handle the rest. Merges, releases, and rollbacks are all automated.",
  },
  {
    icon: <Bot />,
    title: "Intelligent Monitoring",
    description: "Proactive monitoring and alerting on performance, errors, and security vulnerabilities with AI-driven insights.",
  },
];

export default function Features() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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
        stiffness: 100,
      },
    },
  };

  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Everything you need to ship faster
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            R3ACTR is more than just a CI/CD tool. It's a comprehensive platform designed to eliminate friction and amplify your team's potential.
          </p>
        </div>

        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card className="h-full bg-secondary border-none transform transition-all duration-300 hover:scale-105 hover:bg-secondary/80">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
