import { Button } from "@/components/ui/button";
import { ArrowRight, Banknote } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        
        {/* Giant Text in Background */}
        <h1 className="absolute inset-x-0 top-1/2 -translate-y-1/2 font-extrabold text-[20vw] md:text-[18vw] lg:text-[15rem] text-gray-500/10 leading-none select-none z-0">
          Monexo
        </h1>
        
        {/* UI Images */}
        <div className="relative z-10 flex justify-center items-center">
          <div className="relative w-full max-w-5xl h-[400px] md:h-[600px]">
            <Image 
              src="https://placehold.co/300x400.png"
              alt="App Screenshot 1"
              width={300}
              height={400}
              className="absolute top-0 left-0 -translate-x-1/4 md:-translate-x-1/3 rotate-[-15deg] rounded-3xl shadow-2xl bg-white/5 backdrop-blur-md border border-white/10"
              data-ai-hint="finance app dark"
            />
             <Image 
              src="https://placehold.co/350x700.png"
              alt="App Screenshot center"
              width={350}
              height={700}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 rounded-3xl shadow-2xl bg-white/5 backdrop-blur-md border border-white/10"
              data-ai-hint="finance app dark"
            />
             <Image 
              src="https://placehold.co/300x400.png"
              alt="App Screenshot 2"
              width={300}
              height={400}
              className="absolute bottom-0 right-0 translate-x-1/4 md:translate-x-1/3 rotate-[15deg] rounded-3xl shadow-2xl bg-white/5 backdrop-blur-md border border-white/10"
              data-ai-hint="finance app dark"
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="absolute bottom-8 left-0 right-0 z-30">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Banknote className="w-5 h-5" />
                        <span>Expense Control</span>
                    </div>
                    <p className="text-sm text-muted-foreground hidden md:block">Your All-in-One Finance Management Platform</p>
                    <Button variant="outline" className="bg-primary/10 border-primary/20 hover:bg-primary/20">
                        Figma File <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
      </div>
       <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20 pointer-events-none"></div>
    </section>
  );
}
