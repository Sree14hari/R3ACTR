"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Rocket } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const hoverEffect = {
  scale: 1.05,
  transition: { type: "spring", stiffness: 300, damping: 10 },
};

export default function Overview() {
  return (
    <section id="overview" className="relative py-20 sm:py-32 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary font-display">
            Who We Are
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl font-sans">
            Built by Students. Powered by Passion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div custom={0} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={cardVariants} whileHover={hoverEffect}>
            <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center gap-4">
                <Rocket className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl font-display">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-sans">
                  R3CTR is a next-generation student-led software innovation
                  startup, committed to building intelligent, impactful, and
                  accessible digital solutions. Rooted in creativity and driven
                  by a passion for technology, we focus on creating products that
                  solve real-world problems — especially in education,
                  productivity, and grassroots sectors like agriculture.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={cardVariants} whileHover={hoverEffect}>
            <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center gap-4">
                <Target className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl font-display">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-sans">
                  To empower users — especially students and underserved
                  communities — with innovative tools that simplify lives,
                  promote learning, and bridge digital gaps using open
                  technologies and smart design.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={cardVariants} whileHover={hoverEffect}>
            <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center gap-4">
                <Users className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl font-display">Our Team</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-sans">
                  R3CTR is more than just a startup — it's a movement. We're a
                  team of young tech enthusiasts, builders, and visionaries
                  shaping tools for tomorrow — today.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
