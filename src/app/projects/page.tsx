
"use client";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import Background from "@/components/landing/Background";
import ProjectCard from "@/components/projects/ProjectCard";
import { motion } from "framer-motion";

const projects = [
    {
        title: "SemSync – Your Smart Academic Companion",
        description: "SemSync is an all-in-one academic toolkit designed for Kerala Technical University (KTU) students. Built by the R3ACTR team, SemSync simplifies the student journey by bringing together everything you need — notes, past question papers, college events, and more — all in one clean, intuitive app.",
        image: "https://placehold.co/600x400.png",
        aiHint: "academic app mobile",
        tags: ["Flutter", "Firebase", "Education", "Mobile App"],
        link: "#",
    },
];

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
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary font-display">
                                Our Ongoing Project
                            </h1>
                            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
                                Introducing our flagship academic companion.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8 max-w-2xl mx-auto">
                            {projects.map((project, index) => (
                                <ProjectCard key={index} project={project} index={index} />
                            ))}
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
}
