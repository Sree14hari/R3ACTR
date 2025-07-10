import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlayCircle } from "lucide-react";

export default function Preview() {
  return (
    <section id="preview" className="py-20 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Live Preview</h2>
          <p className="text-lg text-muted-foreground mt-4">Interact with a live demo of our application.</p>
        </div>
        <div className="relative aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden glow-border">
          <Image
            src="https://placehold.co/1280x720.png"
            alt="App Preview"
            fill={true}
            className="object-cover opacity-50"
            data-ai-hint="dashboard futuristic"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Button size="lg" variant="ghost" className="text-primary hover:bg-primary/10 hover:text-primary scale-150 transition-transform duration-300 hover:scale-[1.6]">
              <PlayCircle className="w-24 h-24" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
