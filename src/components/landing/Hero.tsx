import { Button } from "@/components/ui/button";
import Link from "next/link";
import ThreeScene from "./ThreeScene";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <ThreeScene />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 text-glow">
          R3CTR
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 max-w-2xl mx-auto mb-8">
          Powering Tomorrow&apos;s Ideas — Today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="transition-all duration-300 hover:shadow-lg hover:shadow-primary/50">
            <Link href="#features">Explore App</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="transition-all duration-300 hover:shadow-lg hover:shadow-accent/50 border-accent/50 text-accent hover:bg-accent/10 hover:text-accent">
            <Link href="#contact">Join the Revolution</Link>
          </Button>
        </div>
      </div>
       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-primary rounded-full relative">
            <div className="w-1 h-2 bg-primary rounded-full absolute top-2 left-1/2 -translate-x-1/2 animate-bounce"></div>
          </div>
        </div>
    </section>
  );
}
