
"use client";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import Background from "@/components/landing/Background";
import ProjectCard from "@/components/projects/ProjectCard";
import { motion } from "framer-motion";

const projects = [
    {
        title: "Project One",
        description: "A brief description of the first project, highlighting its main features and purpose. This project solves a real-world problem using modern technologies.",
        image: "https://placehold.co/600x400.png",
        aiHint: "modern tech app",
        tags: ["Next.js", "TypeScript", "Tailwind CSS"],
        link: "#",
    },
    {
        title: "Project Two",
        description: "An overview of the second project. It focuses on user experience and provides a seamless journey for its users from start to finish.",
        image: "https://placehold.co/600x400.png",
        aiHint: "user interface design",
        tags: ["React", "Firebase", "Framer Motion"],
        link: "#",
    },
    {
        title: "Project Three",
        description: "This project showcases advanced AI integration, leveraging machine learning to deliver intelligent features and data-driven insights.",
        image: "https://placehold.co/600x400.png",
        aiHint: "artificial intelligence brain",
        tags: ["Python", "Genkit", "Cloud"],
        link: "#",
    },
    {
        title: "Project Four",
        description: "A mobile-first application designed for productivity, helping users stay organized and focused on their most important tasks.",
        image: "https://placehold.co/600x400.png",
        aiHint: "mobile app productivity",
        tags: ["Flutter", "Dart", "SQLite"],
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
                                Our Projects
                            </h1>
                            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
                                A selection of our work.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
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
