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

export default function Overview() {
  return (
    <section id="overview" className="relative py-20 sm:py-32 bg-background overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transform-gpu overflow-hidden blur-3xl"
      >
        <motion.div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%+20rem)] aspect-[1155/678] w-[36.125rem] translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#8085ff] to-[#4c51bf] opacity-10 sm:left-[calc(50%+30rem)] sm:w-[72.1875rem]"
          animate={{
            rotate: [30, 60, 30],
            x: ["50%", "60%", "50%"],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 25,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror",
          }}
        />
         <motion.div
          style={{
            clipPath: 'circle(30% at 20% 70%)',
          }}
          className="relative left-[calc(50%-25rem)] top-[10rem] aspect-[1155/678] w-[35rem] -translate-x-1/2 rotate-[-20deg] bg-gradient-to-tr from-[#4c51bf] to-[#6d28d9] opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            y: [0, -20, 0],
            x: ["-50%", "-60%", "-50%"]
          }}
          transition={{
            duration: 30,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror",
            delay: 2,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary">
            Who We Are
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
            Built by Students. Powered by Passion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div custom={0} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={cardVariants}>
            <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20">
              <CardHeader className="flex flex-row items-center gap-4">
                <Rocket className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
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

          <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={cardVariants}>
            <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20">
              <CardHeader className="flex flex-row items-center gap-4">
                <Target className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To empower users — especially students and underserved
                  communities — with innovative tools that simplify lives,
                  promote learning, and bridge digital gaps using open
                  technologies and smart design.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={cardVariants}>
            <Card className="h-full bg-card/50 border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-primary/20">
              <CardHeader className="flex flex-row items-center gap-4">
                <Users className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl">Our Team</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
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
