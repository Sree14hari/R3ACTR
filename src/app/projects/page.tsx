
"use client";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import Background from "@/components/landing/Background";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const project = {
    title: "SemSync – Your Smart Academic Companion",
    description: "SemSync is an all-in-one academic toolkit designed for Kerala Technical University (KTU) students. Built by the R3ACTR team, SemSync simplifies the student journey by bringing together everything you need — notes, past question papers, college events, and more — all in one clean, intuitive app.",
    image: "https://images.hindustantimes.com/rf/image_size_640x362/HT/p2/2015/12/01/Pictures/_c34102da-9849-11e5-b4f4-1b7a09ed2cea.jpg",
    aiHint: "academic app mobile",
    tags: ["Flutter", "Firebase", "Education", "Mobile App"],
    link: "https://drive.google.com/file/d/1h1UWFbSncSAlQUcDezh54nApVxpfaM9o/view?usp=sharing",
};

export default function ProjectsPage() {
    return (
        <div className="relative flex flex-col min-h-screen bg-background text-foreground overflow-x-clip">
            <Background />
            <div className="relative z-10 flex flex-col flex-1">
                <Header />
                <main className="flex-1 py-20 sm:py-32">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.5 }}
                            className="text-center mb-12"
                        >
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary font-display flex items-center justify-center gap-4">
                                <span>Our Ongoing Project</span>
                                <span className="relative flex h-3 w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                            </h1>
                            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
                                Introducing our flagship academic companion.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-5xl mx-auto bg-card/30 p-8 rounded-lg border border-border/20 backdrop-blur-sm"
                        >
                            <motion.div 
                                className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-lg"
                                whileHover={{ scale: 1.03 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    layout="fill"
                                    objectFit="cover"
                                    data-ai-hint={project.aiHint}
                                />
                            </motion.div>
                            <div className="flex flex-col justify-center">
                                <h2 className="text-3xl font-bold font-display text-primary mb-4">{project.title}</h2>
                                <p className="text-muted-foreground font-sans mb-6">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <Badge key={tag} variant="secondary" className="font-sans">{tag}</Badge>
                                    ))}
                                </div>
                                <Link href={project.link} target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" className="w-full sm:w-auto font-sans bg-primary/10 hover:bg-primary/20">
                                        View Project
                                        <ArrowUpRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
}
