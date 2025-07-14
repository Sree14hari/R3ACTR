"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Palette, Smartphone, Cpu, Globe, Linkedin, Github, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const founders = [
  {
    name: "Abhinav R",
    role: "Co-Founder & UI/UX Designer",
    description: "Designs intuitive, accessible, and beautiful interfaces. Ensures every product feels as good as it functions — blending usability with a modern aesthetic.",
    icon: Palette,
    initials: "AR",
    image: "/images/abhinav.png",
    aiHint: "designer portrait",
    linkedin: "https://www.linkedin.com/in/abhinav-r-a2b970286",
    github: "https://github.com/abhinavr-19",
    email: "abhinavkichu67@gmail.com",
  },
  {
    name: "SreeHari R",
    role: "Co-Founder & App Developer",
    description: "Expert in Flutter and cross-platform mobile/web development. Leads end-to-end app creation — from UI to deployment — with a focus on speed, simplicity, and offline capabilities.",
    icon: Smartphone,
    initials: "SR",
    image: "/images/sreehari.png",
    aiHint: "developer portrait",
    linkedin: "https://www.linkedin.com/in/sree14hari/",
    github: "https://github.com/Sree14hari",
    email: "sreehari14shr@gmail.com",
    portfolio: "https://shr-sreehari.web.app/",
  },
  {
    name: "Kalidas V.S",
    role: "Co-Founder & AI/ML Engineer",
    description: "Works on machine learning models, intelligent systems, and data-driven features. Brings smart functionality to life with a focus on innovation and accuracy.",
    icon: Cpu,
    initials: "KV",
    image: "/images/kali.jpg",
    aiHint: "engineer portrait",
    linkedin: "https://www.linkedin.com/in/kalidas-v-s-853b0a293",
    github: "https://github.com/Kalidas797",
    email: "kalidasvs797@gmail.com",
  },
  {
    name: "Neeraj Sukumaran",
    role: "Co-Founder & Full-Stack Developer",
    description: "Builds scalable web systems, APIs, and robust backends. Bridges frontend and backend to deliver seamless, reliable digital experiences.",
    icon: Globe,
    initials: "NS",
    image: "/images/neeraj.png",
    aiHint: "developer portrait",
    linkedin: "https://www.linkedin.com/in/neeraj-sukumaran-27b6122a1",
    github: "https://github.com/Neeraj2303",
    email: "neerajofficial1133@gmail.com",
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
  scale: 1.05,
  y: -5,
  transition: { type: "spring", stiffness: 300, damping: 10 },
};

const socialHover = {
  scale: 1.2,
  transition: { type: "spring", stiffness: 300, damping: 10 },
};

export default function Founders() {
  return (
    <section id="members" className="relative py-20 sm:py-32 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary font-display">
            Our Founders
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
            The minds behind the mission.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {founders.map((founder, i) => (
            <motion.div 
              key={founder.name}
              custom={i} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, amount: 0.3 }} 
              variants={cardVariants} 
              whileHover={hoverEffect}
            >
              <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20 backdrop-blur-sm flex flex-col text-center">
                <CardHeader className="items-center">
                  <Avatar className="w-24 h-24 mb-4 border-2 border-primary/50">
                    <AvatarImage src={founder.image} alt={founder.name} data-ai-hint={founder.aiHint} className="object-cover" />
                    <AvatarFallback>{founder.initials}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-xl font-display">{founder.name}</CardTitle>
                  <p className="text-sm text-primary font-sans">{founder.role}</p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground font-sans text-sm">
                    {founder.description}
                  </p>
                </CardContent>
                <CardFooter className="justify-center pt-4">
                  <div className="flex items-center space-x-2">
                    <Link href={founder.linkedin} target="_blank" rel="noopener noreferrer">
                      <motion.div whileHover={socialHover}>
                        <Button variant="ghost" size="icon" className="hover:text-primary">
                          <Linkedin className="h-5 w-5" />
                          <span className="sr-only">LinkedIn</span>
                        </Button>
                      </motion.div>
                    </Link>
                    <Link href={founder.github} target="_blank" rel="noopener noreferrer">
                       <motion.div whileHover={socialHover}>
                        <Button variant="ghost" size="icon" className="hover:text-primary">
                          <Github className="h-5 w-5" />
                          <span className="sr-only">GitHub</span>
                        </Button>
                      </motion.div>
                    </Link>
                    {founder.portfolio && (
                      <Link href={founder.portfolio} target="_blank" rel="noopener noreferrer">
                        <motion.div whileHover={socialHover}>
                          <Button variant="ghost" size="icon" className="hover:text-primary">
                            <Globe className="h-5 w-5" />
                            <span className="sr-only">Portfolio</span>
                          </Button>
                        </motion.div>
                      </Link>
                    )}
                    <Link href={`mailto:${founder.email}`}>
                       <motion.div whileHover={socialHover}>
                        <Button variant="ghost" size="icon" className="hover:text-primary">
                          <Mail className="h-5 w-5" />
                          <span className="sr-only">Email</span>
                        </Button>
                      </motion.div>
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
