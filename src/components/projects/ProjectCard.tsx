
"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowUpRight } from "lucide-react";

type Project = {
    title: string;
    description: string;
    image: string;
    aiHint: string;
    tags: string[];
    link: string;
};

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
  scale: 1.03,
  y: -5,
  transition: { type: "spring", stiffness: 300, damping: 10 },
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={cardVariants}
      whileHover={hoverEffect}
    >
      <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20 backdrop-blur-sm flex flex-col overflow-hidden">
        <CardHeader className="p-0">
          <div className="relative w-full h-48">
            <Image
              src={project.image}
              alt={project.title}
              layout="fill"
              objectFit="cover"
              data-ai-hint={project.aiHint}
            />
          </div>
        </CardHeader>
        <div className="p-6 flex flex-col flex-grow">
            <CardTitle className="text-xl font-display mb-2">{project.title}</CardTitle>
            <CardContent className="p-0 flex-grow">
                <p className="text-muted-foreground font-sans text-sm">
                    {project.description}
                </p>
            </CardContent>
            <CardFooter className="p-0 pt-4 flex-col items-start gap-4">
                <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="font-sans">{tag}</Badge>
                ))}
                </div>
                <Link href={project.link} target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button variant="outline" className="w-full mt-2 font-sans bg-primary/10 hover:bg-primary/20">
                        View Project
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </CardFooter>
        </div>
      </Card>
    </motion.div>
  );
}
