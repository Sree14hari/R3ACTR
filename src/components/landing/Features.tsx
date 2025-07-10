import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Zap, ShieldCheck, Lightbulb } from "lucide-react";

const features = [
  {
    icon: <BrainCircuit className="w-10 h-10 text-primary" />,
    title: "AI-Powered",
    description: "Leverage cutting-edge artificial intelligence to automate and innovate.",
  },
  {
    icon: <Zap className="w-10 h-10 text-primary" />,
    title: "Blazing Speed",
    description: "Experience unparalleled performance and lightning-fast response times.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "Ultimate Privacy",
    description: "Your data is yours. We ensure top-tier security and privacy standards.",
  },
  {
    icon: <Lightbulb className="w-10 h-10 text-primary" />,
    title: "Constant Innovation",
    description: "We are always pushing boundaries to bring you the future of technology.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Core Features</h2>
          <p className="text-lg text-muted-foreground mt-4">Discover what makes R3CTR the ultimate solution.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/50 border-border/50 text-center animate-float" style={{ animationDelay: `${index * 150}ms` }}>
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
