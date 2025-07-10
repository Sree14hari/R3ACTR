import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Sparkles } from "lucide-react";
import { Apple, Framer, Linkedin, Workflow } from "lucide-react";
import { Google } from "@/components/icons/Google";
import { Microsoft } from "@/components/icons/Microsoft";
import { StarIcon } from "@/components/icons/Star";


export default function Hero() {
  return (
    <section className="relative w-full py-20 md:py-32">
      <div className="container mx-auto px-4 text-left relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                <Badge
                variant="outline"
                className="mb-6 bg-card/50 border-border"
                >
                <Sparkles className="h-4 w-4 mr-2 text-primary" />
                Latest AI Integration just arrived
                </Badge>
                <h1 className="font-extrabold text-5xl md:text-6xl lg:text-7xl tracking-tighter mb-4 font-display">
                Boost your
                <br />
                website's SEO
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl mb-8">
                Best analytics app for agencies, consultants, affiliates, and e-commerce.
                </p>
                <div className="flex justify-start gap-4 mb-16">
                <Button size="lg">
                    Start a Free Trial <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline">
                    Watch Demo
                </Button>
                </div>
                 <div className="flex justify-start items-center gap-8 md:gap-12 flex-wrap text-muted-foreground">
                    <Google className="h-6 w-auto" />
                    <div className="flex items-center gap-2">
                        <Framer className="h-5 w-5" /> Framer
                    </div>
                    <div className="flex items-center gap-2">
                        <Apple className="h-5 w-5" /> Apple
                    </div>
                    <div className="flex items-center gap-2">
                        <Workflow className="h-5 w-5" /> Adobe
                    </div>
                    <div className="flex items-center gap-2">
                        <Linkedin className="h-5 w-5" /> LinkedIn
                    </div>
                    <div className="flex items-center gap-2">
                        <Microsoft className="h-5 w-5" /> Microsoft
                    </div>
                </div>
            </div>
            <div className="relative hidden md:block">
                 <StarIcon className="absolute top-0 left-1/2 w-16 h-16 text-primary/80 animate-pulse" />
                 <StarIcon className="absolute top-1/4 right-0 w-24 h-24 text-primary/70 animate-pulse delay-75" />
                 <StarIcon className="absolute bottom-1/4 left-0 w-12 h-12 text-primary/60 animate-pulse delay-150" />
                 <StarIcon className="absolute bottom-0 right-1/2 w-20 h-20 text-primary/90 animate-pulse delay-200" />
            </div>
        </div>
      </div>
    </section>
  );
}
