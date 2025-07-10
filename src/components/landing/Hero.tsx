import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-32 grid md:grid-cols-2 gap-8 items-center">
        <div className="relative z-10 text-left">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4">
            FASTER DATA WITH <span className="text-primary">AI.</span>
          </h1>
          <div className="flex gap-8 my-12">
            <div className="p-4 border border-white/10 rounded-lg">
                <p className="text-4xl font-bold">240+</p>
                <p className="text-sm text-muted-foreground">PARTNERS</p>
            </div>
             <div className="p-4 border border-white/10 rounded-lg">
                <p className="text-4xl font-bold">92%</p>
                <p className="text-sm text-muted-foreground">FASTER TECHNOLOGY</p>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-md mb-8">
            Better data leads to more performance models. Performant models lead to faster deployment.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="border-white/20">
              Talk to sales
            </Button>
          </div>
        </div>

        <div className="relative h-full min-h-[400px]">
          <Image
            src="https://placehold.co/800x800.png"
            alt="Robotic Hand"
            width={800}
            height={800}
            className="absolute -bottom-20 -right-40"
            data-ai-hint="robot hand"
          />
           <Image
            src="https://placehold.co/400x400.png"
            alt="Abstract Shape"
            width={400}
            height={400}
            className="absolute top-0 left-20 animate-pulse"
            data-ai-hint="abstract purple"
          />
        </div>
      </div>
       <div className="container mx-auto px-4 py-20 md:py-32 grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-96">
                <Image
                    src="https://placehold.co/600x600.png"
                    alt="AI Brain"
                    fill
                    className="object-contain"
                    data-ai-hint="abstract dark"
                />
            </div>
            <div>
                 <h2 className="font-headline text-5xl font-bold tracking-tighter mb-12">
                    OF AI
                </h2>
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                         <Image src="https://placehold.co/80x80.png" alt="Manage" width={80} height={80} data-ai-hint="abstract pink" className="rounded-full" />
                         <div>
                            <h3 className="text-xl font-bold">Manage</h3>
                            <p className="text-muted-foreground">Retrieve human insights for search relevance, ecommerce</p>
                         </div>
                    </div>
                     <div className="flex items-start gap-4">
                         <Image src="https://placehold.co/80x80.png" alt="Automate" width={80} height={80} data-ai-hint="abstract green" className="rounded-full"/>
                         <div>
                            <h3 className="text-xl font-bold">Automate</h3>
                            <p className="text-muted-foreground">Achieve robust document understanding and extraction.</p>
                         </div>
                    </div>
                     <div className="flex items-start gap-4">
                         <Image src="https://placehold.co/80x80.png" alt="Generate" width={80} height={80} data-ai-hint="abstract blue" className="rounded-full"/>
                         <div>
                            <h3 className="text-xl font-bold">Generate</h3>
                            <p className="text-muted-foreground">Augment ground-truth training data with infinite varieties</p>
                         </div>
                    </div>
                </div>
            </div>
       </div>
    </section>
  );
}
